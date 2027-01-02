import type { StoredLog } from './log-store';
import roles from '../../../../../language/ja/roles.yaml';
import game from '../../../../../language/ja/game.yaml';
import { cleanText } from '../players/directory';

export interface Death {
  name: string;
  announcement: StoredLog;
  summary: string;
  cause?: { text: string; time: number };
  skill?: StoredLog;
  will?: StoredLog;
}
export type Entry =
  | { type: 'log'; log: StoredLog }
  | { type: 'deaths'; deaths: Death[] };

// These are the same templates used by server/rpc/game/game.coffee. Only the
// records actually delivered to this view may contribute to a group.
const endings = Object.values(game.found)
  .filter((template) => template.startsWith('{{name}}'))
  .map((template) => template.slice('{{name}}'.length))
  .sort((a, b) => b.length - a.length);
const missing = game.found.missing.replace('{{name}}', '').trim();
export const isMissing = (death: Death) => death.summary === missing;
const emmaEndings = Object.values(roles.Emma.result).map((template) =>
  template.slice('{{name}}'.length),
);
const [causeStart, causeEnd] = game.foundDetail.situation
  .slice('{{name}}'.length)
  .split('{{detail}}');
const inBatch = (start: number, time: number) =>
  time >= start && time - start <= 5000;

function announcement(log: StoredLog): Death | undefined {
  if (log.mode !== 'system' || !log.comment || log.name) return;
  const summary = endings.find((ending) => log.comment.endsWith(ending));
  if (!summary) return;
  const name = cleanText(log.comment.slice(0, -summary.length));
  if (name) return { name, announcement: log, summary: summary.trim() };
}

function attach(death: Death, log: StoredLog) {
  if (!inBatch(death.announcement.time, log.time) || death.will) return false;
  const { name } = death;
  if (log.mode === 'will' && cleanText(log.name || '') === name) {
    death.will = log;
    return true;
  }
  if (
    log.mode === 'emmaskill' &&
    !death.skill &&
    emmaEndings.some((ending) => cleanText(log.comment) === name + ending)
  ) {
    death.skill = log;
    return true;
  }
  if (log.mode === 'hidden' && !death.cause && !death.skill) {
    const text = cleanText(log.comment);
    const prefix = name + causeStart;
    if (text.startsWith(prefix) && text.endsWith(causeEnd)) {
      death.cause = {
        text: text.slice(prefix.length, text.length - causeEnd.length),
        time: log.time,
      };
      return true;
    }
  }
  return false;
}

// Consume a day in server order. Return a newest-first view without mutating
// the raw logs (including when a new record finishes a partially received event).
export function groupLogs(logs: readonly StoredLog[]): Entry[] {
  const entries: Entry[] = [];
  let batch: Death[] | undefined;
  for (const log of logs) {
    const death = announcement(log);
    if (death) {
      if (
        !batch ||
        !inBatch(batch[0].announcement.time, log.time) ||
        batch.some((d) => d.name === death.name)
      ) {
        batch = [];
        entries.push({ type: 'deaths', deaths: batch });
      }
      batch.push(death);
    } else if (!batch || !attach(batch[batch.length - 1], log)) {
      batch = undefined;
      entries.push({ type: 'log', log });
    }
  }
  return entries.reverse();
}
