import roles from '../../../../../language/ja/roles.yaml';
import type { StoredLog } from '../logs/log-store';
import { cleanText, escapePattern } from '../players/directory';

export type Announcement =
  | { kind: 'bread' | 'bakerDeath' | 'fireworks' }
  | { kind: 'trouble'; count: number }
  | { kind: 'drawGirl'; count: number; names: string[] };

// Use the same public templates as the server. An actor's private selection
// can be cancelled, so it must never trigger a room announcement.
function pattern(template: string) {
  const pieces = template.split(/({{name}}|{{count}})/).map((part) => {
    if (part === '{{name}}') return '(.{1,128}?)';
    if (part === '{{count}}') return '([1-9]\\d*)';
    return escapePattern(part);
  });
  return new RegExp('^' + pieces.join('') + '$');
}

const trouble = pattern(roles.TroubleMaker.announce);
const drawGirl = pattern(roles.DrawGirl.reveal);

export function announcement(log: StoredLog): Announcement | undefined {
  if (log.mode !== 'system' || log.name || log.to != null || !log.comment)
    return;
  const text = cleanText(log.comment);
  if (text === roles.Baker.alive) return { kind: 'bread' };
  if (text === roles.Baker.dead) return { kind: 'bakerDeath' };
  if (text === roles.Pyrotechnist.affect) return { kind: 'fireworks' };

  const riot = trouble.exec(text);
  if (riot) return { kind: 'trouble', count: Number(riot[1]) };
  const reveal = drawGirl.exec(text);
  if (reveal)
    return { kind: 'drawGirl', names: [reveal[1]], count: Number(reveal[2]) };
}
