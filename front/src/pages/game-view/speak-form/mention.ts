import type { Member } from '../players/directory';

export interface SearchRange {
  start: number;
  end: number;
  query: string;
}

export function findMention(value: string, cursor: number): SearchRange | null {
  const prefix = value.slice(0, cursor);
  const start = Math.max(prefix.lastIndexOf('@'), prefix.lastIndexOf('＠'));
  if (start < 0 || /[\w.+-]/.test(prefix[start - 1] || '')) return null;
  const query = prefix.slice(start + 1);
  if (/[\s，。？！、,!?]/.test(query)) return null;
  return { start, end: cursor, query };
}

export function matchingMembers(members: Member[], query: string) {
  const term = query.replace(/^#/, '').toLowerCase();
  if (!term) return members;
  const exact = members.filter((m) => String(m.number) === term);
  return exact.concat(
    members.filter(
      (m) =>
        String(m.number) !== term &&
        (String(m.number).startsWith(term) ||
          m.name.toLowerCase().includes(term)),
    ),
  );
}
