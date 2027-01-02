import { action, makeObservable, observable } from 'mobx';
import type { LogBase, VoteResultLog } from '../defs';
import { Death, groupLogs } from '../logs/events';
import type { StoredLog } from '../logs/log-store';
import { cleanText } from '../players/directory';
import game from '../../../../../language/ja/game.yaml';
import roles from '../../../../../language/ja/roles.yaml';
import { announcement, Announcement } from './announcements';

interface ReportBase {
  id: string;
  day: number;
  round?: number;
  more?: number;
  actor?: string;
  target?: string;
  shooters?: string[];
}
interface Revival extends ReportBase {
  kind: 'revival';
  revived: { id: string; name: string }[];
}
export interface Departure extends ReportBase {
  kind: 'departure';
  agent: { id: string; name: string };
  captured: { id: string; name: string }[];
}
interface BloodWolf extends ReportBase {
  kind: 'bloodWolf';
  wolf: { id: string; name: string };
}
export interface Ending extends ReportBase {
  kind: 'ending';
  outcome: { scene: string; heading: string; story: string };
}
interface Verdict extends ReportBase {
  kind:
    | 'dawn'
    | 'death'
    | 'punish'
    | 'dictator'
    | 'revote'
    | 'runoff'
    | 'limit'
    | 'none'
    | 'novote';
}
type Settlement = Verdict | Revival | Departure | BloodWolf | Ending;
export type Spared = NonNullable<LogBase['spared']>;
export type Report = (Settlement | (ReportBase & Announcement)) & {
  deaths: Death[];
  spared: Spared[];
  vote?: VoteResultLog;
};

// Only read the log delivered at the time of this event. A refresh may load
// a more complete history after a death, or replace the entire log at game end.
export class Reports {
  private pending = new Map<string, StoredLog[]>();
  private seen = new Set<string>();
  @observable.shallow queue: Report[] = [];

  constructor() {
    makeObservable(this);
  }

  @action collect(log: StoredLog) {
    const id = log.settlementId;
    if (!id) {
      const event = announcement(log);
      if (event) this.announce(log.day, event);
      return;
    }
    if (this.seen.has(id)) return;
    const batch = this.pending.get(id);
    if (batch) batch.push(log);
    else this.pending.set(id, [log]);
  }

  private announce(day: number, event: Announcement) {
    const id = 'village-' + day + '-' + event.kind;
    // Sunrise skills run in random order. Each announces the cumulative
    // number of executions. Keep every pending banner in sync with the total.
    if ('count' in event) {
      for (const [i, queued] of this.queue.entries()) {
        if (queued.day !== day || !('count' in queued)) continue;
        const count = Math.max(queued.count, event.count);
        event.count = count;
        if (queued.kind === 'drawGirl' && event.kind === 'drawGirl') {
          const names = [...new Set([...queued.names, ...event.names])];
          if (names.length !== queued.names.length || count !== queued.count)
            this.queue[i] = { ...queued, names, count };
        } else if (queued.count !== count) {
          this.queue[i] = { ...queued, count };
        }
      }
    }
    if (this.seen.has(id)) return;
    this.seen.add(id);
    this.queue.push({ ...event, id, day, deaths: [], spared: [] });
  }

  @action.bound finish(event: Settlement) {
    if (this.seen.has(event.id)) return;
    this.seen.add(event.id);
    const logs = this.pending.get(event.id) ?? [];
    this.pending.delete(event.id);
    if (event.kind === 'revival') {
      // Night actions and sunrise can produce consecutive batches.
      const last = this.queue[this.queue.length - 1];
      if (last?.kind === 'revival' && last.day === event.day) {
        const revived = new Map(
          [...last.revived, ...event.revived].map((p) => [p.id, p]),
        );
        this.queue[this.queue.length - 1] = {
          ...last,
          revived: Array.from(revived.values()),
        };
      } else {
        this.queue.push({ ...event, deaths: [], spared: [] });
      }
      return;
    }
    const deaths: Death[] = [];
    for (const entry of groupLogs(logs).reverse()) {
      if (entry.type === 'deaths') deaths.push(...entry.deaths);
    }
    if (!deaths.length && (event.kind === 'dawn' || event.kind === 'death'))
      return;

    // Village announcements can arrive between the two sunrise passes.
    if (event.kind === 'dawn') {
      const i = this.queue.findIndex(
        (r) => r.kind === 'dawn' && r.day === event.day,
      );
      if (i !== -1) {
        const dawn = this.queue[i];
        this.queue[i] = { ...dawn, deaths: dawn.deaths.concat(deaths) };
        return;
      }
    }
    const spared = new Map<string, Spared>();
    for (const { spared: reason } of logs) {
      if (reason)
        spared.set(JSON.stringify([reason.name, reason.kind]), reason);
    }
    this.queue.push({
      ...event,
      deaths,
      spared: Array.from(spared.values()),
      vote: logs.find(
        (log): log is StoredLog & VoteResultLog => log.mode === 'voteresult',
      ),
    });
  }

  @action.bound dismiss(id: string) {
    if (this.queue[0]?.id === id) this.queue.shift();
  }

  @action clear() {
    this.queue = [];
    this.pending.clear();
    this.seen.clear();
  }
}

export function deathEffect(death: Death) {
  const { summary, skill, name, cause } = death;
  if (summary === game.found.punish.replace('{{name}}', '').trim())
    return 'punish';
  if (summary === game.found.hunter.replace('{{name}}', '').trim())
    return 'shot';
  // Poisoner, Cat and BlackCat share a cause. Emma sees even less detail.
  // Never identify the source using guessed roles, the final roster or timing.
  if (
    cause?.text === game.foundDetail.poison ||
    cause?.text === game.foundDetail.witch ||
    (skill?.mode === 'emmaskill' &&
      cleanText(skill.comment) ===
        roles.Emma.result.poison.replace('{{name}}', () => name))
  )
    return 'poison';
  return 'death';
}

export function reportEffect(report: Report) {
  const { kind, deaths, spared } = report;
  if (kind === 'punish' || kind === 'dictator') {
    if (deaths.some((d) => deathEffect(d) === 'punish')) return kind;
    return spared.length ? spared[0].kind : 'blocked';
  }
  if (kind === 'death' || kind === 'dawn') {
    if (deaths.some((d) => deathEffect(d) === 'shot')) return 'shot';
    if (deaths.every((d) => deathEffect(d) === 'poison')) return 'poison';
  }
  return kind;
}
export type Effect = ReturnType<typeof reportEffect> | 'aim';
