import { action, makeObservable, observable } from 'mobx';
import type { LogBase, VoteResultLog } from '../defs';
import { Death, groupLogs } from '../logs/events';
import type { StoredLog } from '../logs/log-store';
import { cleanText } from '../players/directory';
import game from '../../../../../language/ja/game.yaml';
import roles from '../../../../../language/ja/roles.yaml';

interface Settlement {
  id: string;
  day: number;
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
  round?: number;
  more?: number;
  actor?: string;
  target?: string;
  shooters?: string[];
}
export type Spared = NonNullable<LogBase['spared']>;
export interface Report extends Settlement {
  deaths: Death[];
  spared: Spared[];
  vote?: VoteResultLog;
}

// Only read the log delivered at the time of this event. A refresh may load
// a more complete history after a death, or replace the entire log at game end.
export class Reports {
  private pending = new Map<string, StoredLog[]>();
  private seen = new Set<string>();
  @observable.shallow queue: Report[] = [];

  constructor() {
    makeObservable(this);
  }

  collect(id: string, log: StoredLog) {
    if (this.seen.has(id)) return;
    const batch = this.pending.get(id);
    if (batch) batch.push(log);
    else this.pending.set(id, [log]);
  }

  @action.bound finish(event: Settlement) {
    if (this.seen.has(event.id)) return;
    this.seen.add(event.id);
    const logs = this.pending.get(event.id) ?? [];
    this.pending.delete(event.id);
    const deaths: Death[] = [];
    for (const entry of groupLogs(logs).reverse()) {
      if (entry.type === 'deaths') deaths.push(...entry.deaths);
    }
    if (!deaths.length && (event.kind === 'dawn' || event.kind === 'death'))
      return;

    // Sunrise and after-sunrise abilities may be resolved in separate passes.
    const last = this.queue[this.queue.length - 1];
    if (
      event.kind === 'dawn' &&
      last?.kind === 'dawn' &&
      last.day === event.day
    ) {
      this.queue[this.queue.length - 1] = {
        ...last,
        deaths: last.deaths.concat(deaths),
      };
      return;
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
