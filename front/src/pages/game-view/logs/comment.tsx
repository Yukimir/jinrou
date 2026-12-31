import { memo, useMemo } from 'react';
import { LogSupplement } from '../defs';
import { LinkedText } from '../../../common/linked-text';
import { cleanText } from '../players/directory';
import { PlayerRef, usePlayers } from '../players/focus';

export function Names({
  text,
  links = false,
}: {
  text: string;
  links?: boolean;
}) {
  const { directory } = usePlayers();
  const parts = useMemo(
    () => directory.split(text, links),
    [directory, text, links],
  );
  return (
    <>
      {parts.map((part, i) =>
        typeof part === 'string' ? (
          links ? (
            <LinkedText key={i} text={part} />
          ) : (
            part
          )
        ) : (
          <PlayerRef key={i} member={part.member} mention={part.mention} />
        ),
      )}
    </>
  );
}

export const CommentContent = memo(function CommentContent({
  comment,
  supplement,
  links = true,
}: {
  comment: string;
  supplement?: LogSupplement[];
  links?: boolean;
}) {
  const text = cleanText(comment);
  if (!links) return <Names text={text} />;
  const parts = supplement?.length ? text.split(/(!(?:\d+)[dD]\d+)/g) : [text];
  return (
    <>
      {parts.map((part, i) => {
        const dice = i % 2 !== 0 && supplement?.[(i - 1) / 2];
        if (dice && dice.type === 'dice' && dice.result?.length) {
          const values = dice.result;
          const sum = values.reduce((a, b) => a + b, 0);
          return (
            <b className="dice" key={i}>
              【{part.slice(1).toUpperCase()}={sum}
              {values.length > 1 ? '(' + values.join('+') + ')' : ''}】
            </b>
          );
        }
        return <Names text={part} links key={i} />;
      })}
    </>
  );
});
