import { useId } from 'react';

function Laurel() {
  return (
    <>
      <path
        d="M51 55Q20 49 13 17Q22 46 51 55
           M14 23Q6 17 10 7Q17 12 14 23
           M19 33Q7 30 3 19Q15 21 19 33
           M23 40Q11 40 4 31Q17 31 23 40
           M31 47Q18 50 10 42Q22 39 31 47
           M41 53Q30 60 19 53Q29 47 41 53
           M29 44Q20 34 26 24Q32 32 29 44
           M39 50Q30 41 34 31Q42 39 39 50"
      />
      <path
        d="M18 15Q23 14 23 7Q24 14 29 15Q24 16 23 23Q22 16 18 15"
        fill="#eefff4"
      />
      <path d="M39 9H95L76 11H47ZM37 23L41 28L37 33L33 28Z" />
    </>
  );
}

function Fracture() {
  return (
    <>
      <path d="M3 22L22 29L32 47L18 38ZM10 14L30 19L39 32L25 24ZM15 43L32 51L42 61Z" />
      <path d="M28 9L39 4H77L67 9ZM47 55L58 51H79L85 55Z" />
      <path d="M53 7L42 23L49 21L36 42L42 26L36 28Z" fill="currentColor" />
      <path d="M7 36L13 40L10 40ZM20 8L27 12L22 13Z" />
    </>
  );
}

function Orbit() {
  return (
    <>
      <g fill="none" stroke="currentColor">
        <path d="M59 12C9 7 8 57 59 52M59 12Q34 15 29 32Q34 49 59 52" />
        <circle cx="28" cy="32" r="11" />
      </g>
      <path d="M28 20Q29 31 40 32Q29 33 28 44Q27 33 16 32Q27 31 28 20Z" />
      <path d="M3 32L8 29L13 32L8 35ZM44 29H61L56 31H44ZM44 35H61L56 33H44Z" />
      <circle cx="37" cy="14" r="2.4" />
      <circle cx="37" cy="50" r="2.4" />
    </>
  );
}

const frames = {
  won: {
    outline:
      'M34 9H92L102 6H122L132 9H190Q191 18 203 21V43Q191 46 190 55H132L122 58H102L92 55H34Q33 46 21 43V21Q33 18 34 9Z',
    ornament: Laurel,
  },
  lost: {
    outline:
      'M19 19L38 8H95L112 13L129 8H186L205 19L192 34L196 42L183 55H130L112 61L94 55H41L28 42L32 34Z',
    ornament: Fracture,
  },
  tie: {
    outline:
      'M52 9H91Q101 9 112 5Q123 9 133 9H172Q197 9 207 32Q197 55 172 55H133Q123 55 112 59Q101 55 91 55H52Q27 55 17 32Q27 9 52 9Z',
    ornament: Orbit,
  },
};

export function ResultFrame({ verdict }: { verdict: keyof typeof frames }) {
  const id = useId();
  const { outline, ornament: Ornament } = frames[verdict];
  const rim = `url(#${id}-rim)`;
  return (
    <svg
      className="ending-result-frame"
      viewBox="0 0 224 64"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-rim`} x2="0" y2="1">
          <stop stopColor="currentColor" />
          <stop offset=".32" stopColor="var(--rim)" />
          <stop offset=".64" stopColor="var(--edge)" />
          <stop offset="1" stopColor="var(--rim)" />
        </linearGradient>
        <linearGradient id={`${id}-face`} x2="0" y2="1">
          <stop stopColor="var(--edge)" />
          <stop offset=".6" stopColor="var(--enamel)" />
          <stop offset="1" stopColor="var(--edge)" />
        </linearGradient>
      </defs>
      <path
        d={outline}
        fill={`url(#${id}-face)`}
        stroke={rim}
        strokeWidth="2.5"
      />
      <path
        d={outline}
        transform="translate(5.6 4.48) scale(.95 .86)"
        fill="none"
        stroke="var(--rim)"
        opacity=".72"
      />
      <g fill={rim}>
        <g id={`${id}-side`}>
          <Ornament />
        </g>
        <use href={`#${id}-side`} transform="translate(224 0) scale(-1 1)" />
      </g>
      {verdict === 'lost' ? (
        <path
          d="M102 5L112 8L122 5L112 14ZM99 52L112 56L125 52L112 62Z"
          fill={rim}
        />
      ) : (
        <g stroke="currentColor" fill="var(--edge)">
          <path d="M103 7L112 1L121 7L112 13ZM103 57L112 51L121 57L112 63Z" />
          <path
            d="M108 7L112 4L116 7L112 10ZM108 57L112 54L116 57L112 60Z"
            fill="var(--rim)"
            stroke="none"
          />
        </g>
      )}
    </svg>
  );
}
