import { createContext, useContext, useState, ReactNode } from 'react';
import { UserRound } from 'lucide-react';
import { Directory, Member } from './directory';

export interface Focus {
  directory: Directory;
  active: Member | undefined;
  toggle(member?: Member): void;
}
export const PlayerContext = createContext<Focus | null>(null);
export function usePlayers() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('Missing room player context');
  return ctx;
}

export function Avatar({
  member,
  size = 24,
  markDead = false,
}: {
  member?: Member;
  size?: number;
  markDead?: boolean;
}) {
  const [failed, setFailed] = useState<string>();
  const icon = member?.player.icon;
  return (
    <span
      aria-hidden="true"
      className="avatar"
      style={{ width: size, height: size }}
    >
      {icon && failed !== icon ? (
        <img
          className="avatar-photo"
          src={icon}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(icon)}
        />
      ) : (
        <UserRound size={Math.round(size * 0.66)} />
      )}
      {markDead && (
        <img className="avatar-dead" src="/images/dead.png" alt="" />
      )}
    </span>
  );
}

export function TeammateTag({ member }: { member?: Member }) {
  return member?.teammate ? <span className="teammate-tag">队友</span> : null;
}

export function PlayerRef({
  member,
  children,
  mention = false,
  size = 18,
  numbered = false,
  avatarOnly = false,
  markDead = false,
  className = '',
}: {
  member?: Member;
  children?: ReactNode;
  mention?: boolean;
  size?: number;
  numbered?: boolean;
  avatarOnly?: boolean;
  markDead?: boolean;
  className?: string;
}) {
  const { active, toggle } = usePlayers();
  if (!member) return <>{children}</>;
  const picked = active === member;
  const label = '#' + member.number + ' ' + member.name;
  return (
    <button
      type="button"
      className={'player-ref ' + (mention ? 'mention ' : '') + className}
      aria-pressed={picked}
      tabIndex={avatarOnly ? -1 : undefined}
      aria-label={
        avatarOnly ? (picked ? '取消聚焦 ' : '聚焦 ') + label : undefined
      }
      title={(picked ? '取消聚焦 ' : '聚焦 ') + label}
      onClick={(e) => {
        e.stopPropagation();
        toggle(member);
      }}
    >
      <Avatar member={member} size={size} markDead={markDead} />
      {numbered && <small>#{member.number}</small>}
      {mention && '@'}
      {!avatarOnly &&
        (children == null || typeof children === 'string' ? (
          <bdi>{children ?? member.name}</bdi>
        ) : (
          children
        ))}
      {mention && <TeammateTag member={member} />}
    </button>
  );
}
