import { Birds, Hills, Moon, Motes } from './landscape';

function Houses({ ruin = false }: { ruin?: boolean }) {
  return (
    <g fill="var(--end-night)">
      <defs>
        <g id="end-house">
          <path d="M-31 4V-34h-8L-10-62h32l22 28h-7V4Z" />
          <path
            d="M-23-34-5-56l17 22v36h-35Z"
            fill="var(--end-mid)"
            opacity=".7"
          />
          <path d="M17-46v-19h9v25Z" />
          <path
            d="m-39-33 28-30h35l6 7-37-1-24 24Z"
            fill="var(--end-fire)"
            opacity=".69"
          />
          <path d="M-8 0v-18q4-6 8 0V0" />
          <path
            className="end-windows"
            fill="var(--end-light)"
            d="M-17-25h6v10h-6zm17-13h4v6H0zm20 14h4v8h-4zm8 0h4v8h-4Z"
          />
        </g>
      </defs>
      <g className="end-town">
        {[
          [471, 328, 0.82],
          [525, 321, 0.73],
          [576, 314, 1],
          [795, 302, 0.87],
          [862, 308, 1.19],
          [914, 312, 0.62],
        ].map(([x, y, s]) => (
          <use
            key={x}
            href="#end-house"
            transform={`translate(${x} ${y}) scale(${s})`}
          />
        ))}
        <g transform={ruin ? 'rotate(-8 685 312)' : undefined}>
          <path d="M599 317v-55h-9l46-47h94l46 48h-14v54Z" />
          <path fill="var(--end-mid)" d="m592 261 41-46h88l-26 46Z" />
          <path d="M669 312V184h-9l22-24 19 23h-6v129Z" />
          <path
            d={
              ruin
                ? 'M633 327V202l12 6 3-30 8 15 22-9 7 32v111Z'
                : 'M630 327V179h-7l12-19 20-81 19 82 13 18h-8v148Z'
            }
          />
          {!ruin && (
            <>
              <path
                d="M655 95V66m-9 11h18"
                fill="none"
                stroke="var(--end-night)"
                strokeWidth="4"
              />
              <path
                d="M655 92l3 69 13 15h9l-9-17Z"
                fill="var(--end-fire)"
                opacity=".7"
              />
              <path
                className="end-windows"
                fill="var(--end-light)"
                d="M641 201v-11q3-12 6 0v11zm20 0v-11q3-12 6 0v11zm-10 0v-11q3-12 6 0v11Z"
              />
              <circle cx="654" cy="223" r="11" fill="var(--end-light)" />
              <path
                d="m654 215v9l6 3"
                fill="none"
                stroke="var(--end-night)"
                strokeWidth="2.5"
              />
              <path d="M636 249h36l-7 6h-29Z" fill="var(--end-mid)" />
            </>
          )}
          <path
            className="end-windows"
            fill="var(--end-light)"
            d="M646 301v-24q8-18 16 0v24zm53-11v-16q4-10 8 0v16zm13 0v-16q4-10 8 0v16zm13 0v-16q4-10 8 0v16zm13 0v-16q4-10 8 0v16z"
          />
        </g>
        <path d="M300 300q95-16 201 0l155 2 95-13 211 2v171H300Z" />
        <g fill="url(#end-stone)">
          {[
            [429, 361, 1.37],
            [544, 382, 1.34],
            [607, 360, 0.73],
            [694, 372, 0.87],
            [771, 363, 1.42],
            [856, 378, 1.13],
            [946, 366, 1.46],
          ].map(([x, y, s]) => (
            <use
              key={x}
              href="#end-house"
              transform={`translate(${x} ${y}) scale(${s})`}
            />
          ))}
        </g>
        <path d="M0 219Q263 374 526 339t438 23v106H0Z" />
      </g>
    </g>
  );
}
function Grove() {
  return (
    <g className="end-near" fill="var(--end-night)">
      {[
        [960, 375, 3.45],
        [896, 355, 1.54],
        [877, 355, 1.16],
        [451, 396, 1.93],
        [479, 374, 1.22],
        [383, 381, 3.71],
      ].map(([x, y, s]) => (
        <use
          key={x}
          href="#end-pine"
          transform={`translate(${x} ${y}) scale(${s})`}
        />
      ))}
      <path d="M264 289q216 56 399 119 130-81 310-92v150H264Z" />
    </g>
  );
}
export function Dawn() {
  return (
    <>
      <Moon x={713} y={232} r={143} rays />
      <Hills />
      <Houses />
      <Birds x={728} y={148} count={7} />
      <Grove />
      <g stroke="var(--end-light)" fill="none" opacity=".57">
        {[0, 7, 14, 21, 28, 35, 42].map((i) => (
          <path
            key={i}
            d={`M${639 - i} ${449 - i}q102-9 84-24t-69-24q-27-7 12-21`}
            strokeWidth={i === 0 ? 2 : 0.85}
            opacity={1 - i / 49}
          />
        ))}
      </g>
      <Motes />
    </>
  );
}

function Cross({
  x,
  y,
  s = 1,
  tilt = 0,
}: {
  x: number;
  y: number;
  s?: number;
  tilt?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
      <path d="M-6 2v-62h-24v-12h24v-24H6v24h24v12H6V2Z" />
      <path
        d="M-6-72v-24H6m-36 36v-12h24m12 0h24"
        fill="none"
        stroke="var(--end-light)"
        opacity=".68"
      />
    </g>
  );
}

export function Extinction() {
  return (
    <>
      <Moon y={174} r={111} eclipse />
      <Hills high />
      <Houses ruin />
      <g fill="var(--end-night)">
        <path d="M915 405 901 245l-49-49-6-56 15 52 42 32-6-50-31-38-13-57 18 51 32 30 11-81 29-63-18 67-5 81 26-25 24-69-15 74-36 46 6 94 52-100-17 83-27 55 38 124Z" />
        <path d="m857 135-52-24-25-34 30 29 34 8-28-24-14-41 23 41 39 27zm64-30-14-66 6-28 3 39 10 29Z" />
        <g className="end-near">
          <path d="M289 308q56-26 230 22t237 18q82-36 209-65v186H289Z" />
          <Cross x={536} y={358} tilt={-12} s={0.79} />
          <Cross x={604} y={352} tilt={6} s={0.56} />
          <Cross x={703} y={393} tilt={8} s={1.82} />
          <Cross x={817} y={351} tilt={16} s={1.1} />
        </g>
      </g>
      <g stroke="var(--end-light)" className="end-rain" strokeOpacity=".32">
        {Array.from({ length: 79 }, (_, i) => (
          <path
            key={i}
            d={`M${354 + ((i * 191) % 798)} ${-146 + ((i * 47) % 686)}l-19 43`}
          />
        ))}
      </g>
      <path
        className="end-fog"
        opacity=".24"
        fill="var(--end-light)"
        d="M95 436q303-92 633-48t413-35l-256 72-278-19Z"
      />
    </>
  );
}

function Fire({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="end-flame" style={{ animationDelay: (-x % 9) / 10 + 's' }}>
        <path
          fill="var(--end-fire)"
          d="M-28 4Q-46-23-19-72q-7 24 7 28C-34-90 26-99-2-150 54-94 11-86 23-58l16-22Q28-27 42-26L30 0Z"
        />
        <path
          fill="var(--end-light)"
          d="M-15 6Q-37-12-11-39l3 14Q21-59 8-88 35-70 19-26l13-6L16 0Z"
        />
      </g>
    </g>
  );
}
export function Riot() {
  return (
    <>
      <Moon x={727} y={192} r={117} />
      <Hills />
      {Array.from({ length: 14 }, (_, i) => (
        <Fire
          x={432 + i * 40}
          y={306}
          s={0.35 + ((i * 5) % 9) * 0.11}
          key={i}
        />
      ))}
      <Houses ruin />
      <g className="end-standard">
        <path d="m622 435 94-374" stroke="var(--end-night)" strokeWidth="9" />
        <path
          fill="var(--end-night)"
          d="m704 70 17-32 3 35Zm6 7q39-20 99 8 53 23 114-6l-33 24 22-1-33 22 16 1-44 61 14 6-34 8 12 12q-76 8-95-15-30-13-67-1Z"
        />
        <path
          transform="rotate(13 778 138)"
          fill="var(--end-light)"
          fillRule="evenodd"
          d="M759 159v-10q-26-32 0-47 18-10 36 0 28 18 2 47v10h-10v-8h-5v8h-8v-8h-5v8zm-3-36q3 23 18 10zm41 0-17 10q13 12 17-10"
        />
      </g>
      <g fill="var(--end-night)" className="end-near">
        <path d="m400 463 96-83 39 20 14-83 18-11 6 23 22-7 1 21-15 12 7 58 92-28 19-66 26-13 18 17-4 27-20 13-1 48 64-26 79-92 8 6-42 85 74-26 97-27v146Z" />
      </g>
      <Motes />
    </>
  );
}
