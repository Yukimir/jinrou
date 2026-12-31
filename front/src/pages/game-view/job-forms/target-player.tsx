import { Avatar, TeammateTag, usePlayers } from '../players/focus';

// The surrounding radio label owns the click. Shared tables and summaries
// show the same player details without a separate action.
export function TargetPlayer({
  name,
  value,
  size = 24,
}: {
  name: string;
  value?: string;
  size?: number;
}) {
  const { directory } = usePlayers();
  const member =
    value === undefined ? directory.named(name) : directory.byId.get(value);
  if (!member) return <bdi>{name}</bdi>;
  return (
    <span className="target-face">
      <Avatar member={member} size={size} />
      <small>#{member.number}</small>
      <span>
        <bdi>{name}</bdi> <TeammateTag member={member} />
      </span>
    </span>
  );
}
