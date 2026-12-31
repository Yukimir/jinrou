import { Fragment, ReactNode } from 'react';

// Keep links out of the player-name matcher. Never interpolate chat as HTML.
export function LinkedText({
  text,
  renderText = (value) => value,
}: {
  text: string;
  renderText?: (value: string) => ReactNode;
}) {
  const parts = text.split(/(https?:\/\/[^\s<>"'，。！？、]+|#\d+)/gi);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        if (i % 2 === 0) return <Fragment key={i}>{renderText(part)}</Fragment>;
        if (part.startsWith('#'))
          return (
            <a key={i} href={'/room/' + part.slice(1)}>
              {part}
            </a>
          );
        const room =
          part.startsWith(location.origin) &&
          part.slice(location.origin.length).match(/^\/room\/(\d+)$/);
        return (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer">
            {room ? '#' + room[1] : part}
          </a>
        );
      })}
    </>
  );
}
