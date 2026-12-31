import { linkPattern } from '../../../common/linked-text';
import type { PlayerInfo, RoleInfo, RolePeersInfo } from '../defs';

export function cleanText(text: string) {
  return (text || '').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '');
}

export type Member = {
  player: PlayerInfo;
  number: number;
  name: string;
  teammate: boolean;
};

// Visibility does not imply an alliance. For example, everyone can see
// Absolute Wolves, and a dual role may still see a former faction's members.
export const teamFields = new Map<string, (keyof RolePeersInfo)[]>([
  [
    'Werewolf',
    ['wolves', 'madpeers', 'spy2s', 'spaceWerewolfImposters', 'absolutewolves'],
  ],
  ['Human', ['peers', 'twins', 'queens', 'santaclauses']],
  ['Fox', ['foxes']],
  ['Vampire', ['vampires', 'draculas']],
  ['Friend', ['friends']],
  ['Cult', ['cultmembers']],
  ['Raven', ['ravens']],
  ['Hooligan', ['hooligans']],
  ['Lorelei', ['loreleis']],
]);

function knownTeammates(role: RoleInfo | null, selfId: string | null) {
  const ids = new Set<string>();
  if (!selfId || !role?.myteam) return ids;
  for (const key of teamFields.get(role.myteam) ?? []) {
    for (const peer of role[key] ?? []) ids.add(peer.id);
  }
  for (const enemy of role.enemies ?? []) ids.delete(enemy.id);
  ids.delete(selfId);
  return ids;
}
export type TextPart = string | { member: Member; mention: boolean };
export const escapePattern = (s: string) =>
  s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Only visible room names and list positions are used in messages. Never use
// real account IDs to resolve free text, even after a game has ended.
export class Directory {
  readonly members: Member[];
  readonly self?: Member;
  readonly byId = new Map<string, Member>();
  private readonly names = new Map<string, Member | null>();
  private readonly pattern: RegExp | null;
  private readonly withLinks: RegExp | null;

  constructor(
    players: PlayerInfo[],
    role: RoleInfo | null,
    selfId: string | null,
  ) {
    const allies = knownTeammates(role, selfId);
    this.members = players.map((player, i) => ({
      player,
      number: i + 1,
      name: cleanText(player.name),
      teammate: allies.has(player.id),
    }));
    for (const member of this.members) {
      this.byId.set(member.player.id, member);
      if (member.name.trim())
        this.names.set(
          member.name,
          this.names.has(member.name) ? null : member,
        );
    }
    this.self = selfId ? this.byId.get(selfId) : undefined;
    const names = [...this.names.keys()].sort((a, b) => b.length - a.length);
    this.pattern = names.length
      ? new RegExp('([@＠]?)(' + names.map(escapePattern).join('|') + ')', 'g')
      : null;
    // Scan the entire token first. A player can be named "兔#1" or "#7".
    // Full @mentions win at the @ position. URLs and room links mask names
    // inside them, so the links are still rendered by LinkedText.
    this.withLinks = this.pattern
      ? new RegExp(linkPattern.source + '|' + this.pattern.source, 'g')
      : null;
  }
  named(name?: string) {
    return name ? this.names.get(cleanText(name)) || undefined : undefined;
  }
  resolve(id?: string, name?: string) {
    const member = id ? this.byId.get(id) : undefined;
    return member && (!name || member.name === cleanText(name))
      ? member
      : this.named(name);
  }
  mention(member: Member) {
    return (
      '@' +
      member.name +
      (this.named(member.name) ? '' : '〔' + member.number + '〕')
    );
  }
  split(text: string, links = false): TextPart[] {
    const parts: TextPart[] = [];
    const pattern = links ? this.withLinks : this.pattern;
    if (!pattern) return [text];
    pattern.lastIndex = 0;
    let cursor = 0,
      match: RegExpExecArray | null;
    while ((match = pattern.exec(text))) {
      const [whole, at, name] = match;
      if (!name) continue;
      let member = this.named(name);
      if (at) {
        const seat = /^〔(\d+)〕/.exec(text.slice(pattern.lastIndex));
        const exact = seat && this.members[Number(seat[1]) - 1];
        if (seat) {
          if (!exact || exact.name !== name) continue;
          member = exact;
          pattern.lastIndex += seat[0].length;
        }
      }
      if (!member) continue;
      const start = match.index + at.length,
        end = match.index + whole.length;
      // Do not turn email addresses or pieces of longer account names into mentions.
      if (
        (at && /[\w.+-]/.test(text[match.index - 1] || '')) ||
        (!at && /^\w/.test(name) && /\w/.test(text[start - 1] || '')) ||
        (/\w$/.test(name) && /\w/.test(text[end] || ''))
      )
        continue;
      if (match.index > cursor) parts.push(text.slice(cursor, match.index));
      parts.push({ member, mention: !!at });
      cursor = pattern.lastIndex;
    }
    if (cursor < text.length) parts.push(text.slice(cursor));
    return parts;
  }
}
