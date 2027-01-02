import { Hills, Moon, Motes } from './landscape';

function Ripples() {
  return (
    <g fill="var(--end-light)" className="end-water">
      {Array.from({ length: 28 }, (_, i) => {
        const x = 629 + ((i * 61) % 124),
          y = 308 + i * 5;
        const w = 8 + ((i * 29) % 56);
        return (
          <path
            key={i}
            opacity={0.26 + (i % 4) * 0.1}
            d={`M${x} ${y}q${w} -4 ${w * 2} 1q-${w} 2 -${w * 2} -1`}
          />
        );
      })}
    </g>
  );
}

function Blossom({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="var(--end-fire)">
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d="M0 0Q-15-19-3-22l3 4 3-4Q14-18 0 0"
        />
      ))}
      <circle r="3" fill="var(--end-light)" />
    </g>
  );
}

export function Lovers() {
  return (
    <>
      <Moon r={143} y={177} />
      <Hills high />
      <path fill="url(#end-stone)" d="M270 285q270 15 680-1l22 192H270Z" />
      <Ripples />
      <g fill="var(--end-night)">
        <path d="M191 294q189 25 306-10c118-38 255-51 470 21v85H811c4-155-236-156-242-1H214Z" />
        <path
          d="M424 287q225-115 540-7"
          fill="none"
          stroke="var(--end-night)"
          strokeWidth="5"
        />
        {Array.from({ length: 15 }, (_, i) => (
          <path
            key={i}
            d={`M${434 + i * 37} ${219 + Math.pow(i - 6.6, 2) * 1.2}v49`}
            stroke="var(--end-night)"
            strokeWidth={i % 3 ? 3 : 7}
          />
        ))}
        <path d="M652 158q-11-13 3-24 20-7 22 14l5 6-5 2-2 9-9 1-1 10 10 13 8 22 10 6-5 5-21-13-1 44h-36l10-43-1-25q0-10 16-16Z" />
        <g className="end-hair">
          <path d="M649 143q-7 21-40 20-29-3-41 20 13-9 33-6-30 12-34 28 17-13 52-13l31-14 12-35Z" />
          <path d="M622 170q-35 26-75-1 10 12 34 14Z" />
        </g>
        <path d="M650 194q-35 31-63 28 31 11 51 9l-41 18q35 6 62-2l3-43ZM708 143q-3-19 16-19l17 7-7 26 7 10 8 18-4 48 3 18h-40l2-44-17 13-6-4 18-28 12-22-1-7-10-3 2-6-5-2Z" />
        <path d="M931-12 884 30 807 45l-74-10 49 14-39 11-50-5 44 10 89-13 40-4-34 32-46 19 54-11 36-22-4 43 16-53 91-44V-9Z" />
        <path d="m971 5-46 111-43 15-20 39 29-32 58-9 24-42Z" />
      </g>
      <g className="end-flowers">
        {[
          [790, 46, 0.88],
          [751, 54, 0.64],
          [864, 59, 1.2],
          [887, 67, 0.84],
          [829, 86, 0.83],
          [906, 127, 1.3],
          [882, 146, 0.47],
          [930, 94, 0.56],
          [831, 42, 0.62],
          [716, 64, 0.42],
        ].map(([x, y, s]) => (
          <Blossom x={x} y={y} s={s} key={x} />
        ))}
      </g>
      <path
        className="end-thread"
        pathLength="1"
        fill="none"
        stroke="#fff1d3"
        strokeWidth="2.5"
        d="M381 206C556 93 595 287 690 209 853 89 731 43 690 113 643 42 527 99 690 209 788 290 872 186 966 209"
      />
      <use href="#end-star" x="690" y="211" fill="#fffbe2" />
      <Motes petals />
    </>
  );
}

function Siren() {
  return (
    <g fill="var(--end-night)">
      {/* Hair, profile and the upturned tail form one silhouette against the moon. */}
      <g className="end-hair">
        <path d="M680 93C733 71 735 141 779 119c57-34 99-15 120 12-49-31-77 0-108 18 50 4 96-16 145 39-89-58-113 39-206-7 40 34 65 11 115 36-29-6-57 16-107 1-20-8-54-36-58-69Z" />
        <path d="M694 103c48-13 49 26 96-6 43-29 69-19 91-11-62-11-65 16-89 24-47 29-63-10-98-7m66 62q114 36 143 46-75 0-143-46" />
        <path
          fill="var(--end-fire)"
          d="M712 128q41 46 119-8-69 43-119 8m3 17q27 33 82 36-52 6-82-36"
        />
      </g>
      <path d="M658 111q3-25 33-21t29 43l-6 39q-7-30-20-25l-4 9q29 13 25 48l-6 32 21 32-62 10 1-32 12-27q-18-2-20-22l8-36 4-18-17-3-1-11-6-3 8-11Z" />
      <path d="M673 164q-21 35-38 32l-32-5-13-18-4 3 4 17 12 9q43 25 76-2zm40 23q9 40 40 68l21 2-2 4-26 3-25-16-19-34Z" />
      <path d="M800 335q-36-70-74-77l-30-7-29-4-39 9-25 38-41 29-3 18Z" />
      <g className="end-fin">
        <path d="M701 253c-37-30-103-18-121 15-24 42-50 23-55 6q17-22 6-48-26-3-41-28-4 42 25 68-39-30-62-17 21 30 56 28c17 61 88 51 108 14 14-27 65 2 84-38Z" />
        <path
          fill="var(--end-mid)"
          d="M596 266q-37 41-60 30 26 29 73-30l37-18Z"
        />
      </g>
      <path
        fill="var(--end-light)"
        d="m724 265-34-7 16-4 60 18-1 7zm-63-153 13 3-10 3Z"
      />
      <path d="m663 99-6-19 15 7 7-22 9 21 20-9-6 19Z" />
      <use href="#end-star" fill="#fffbd5" x="677" y="88" />
    </g>
  );
}

export function Lorelei() {
  return (
    <>
      <Moon r={135} x={670} y={171} />
      <g fill="none" stroke="var(--end-light)" strokeWidth="1.7" opacity=".72">
        {[0, 1, 2].map((i) => (
          <path
            className="end-song"
            key={i}
            pathLength="1"
            transform={`translate(0 ${i * 11})`}
            d="M606 155C488 76 517 301 432 146M748 163Q833 269 965 91"
          />
        ))}
      </g>
      <path
        fill="url(#end-stone)"
        d="M0 235 307 210l120 59 159-9 99 26 137-32 138-58v264H0Z"
      />
      <path
        fill="var(--end-fire)"
        opacity=".6"
        d="m358 263 261 12 193-5q103-32 156 22v78H427Z"
      />
      <Siren />
      <g transform="translate(693 335) scale(1 .25)">
        <circle r="314" fill="url(#end-stone)" />
        <g className="end-vortex" fill="none" stroke="var(--end-light)">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              r={73 + i * 46}
              strokeWidth={4 + i}
              opacity={0.9 - i * 0.052}
              strokeDasharray={`${85 + i * 57} 30 17 38 37 21`}
            />
          ))}
        </g>
        <circle r="62" fill="var(--end-night)" />
      </g>
      <g className="end-swell">
        <path
          fill="var(--end-night)"
          d="M284 292q82-60 250-8-73-4-86 32-10 43 244 96 235-19 198-115-13-34-74-32 78-91 162-24l1 226H279Z"
        />
        <path
          fill="var(--end-fire)"
          d="M816 265q39-35 107 10 47 60-55 95 114-20 77-104-18-47-129-1Zm-451 42q93-52 169-23-72-58-169 23"
        />
        <path
          fill="var(--end-light)"
          d="M801 279q51-69 92-51-31 0-48 23l29 8q-32-4-41 18l-9-7Z"
        />
      </g>
      <Motes />
    </>
  );
}
