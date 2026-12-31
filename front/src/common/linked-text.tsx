import { Fragment } from 'react';

// This expression is shared with the player tokenizer. The URL scheme is
// case-insensitive but a player name must keep its original case.
export const linkPattern =
  /[Hh][Tt][Tt][Pp][Ss]?:\/\/[^\s<>"'，。！？、]+|#\d+/;
const splitLinks = new RegExp('(' + linkPattern.source + ')', 'g');

export function LinkedText({ text }: { text: string }) {
  const parts = text.split(splitLinks);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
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
