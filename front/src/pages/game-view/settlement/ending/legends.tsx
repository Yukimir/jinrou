import { Hills, Moon, Motes } from './landscape';

function Sword({
  x,
  y,
  s = 1,
  angle = 0,
}: {
  x: number;
  y: number;
  s?: number;
  angle?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`}>
      <path d="M0 0-7-110l-24-6-3-11 29 7v-29l-4-7 9-10 9 10-4 7v29l29-7-3 11-24 6Z" />
      <path
        fill="var(--end-light)"
        d="M0-2v-105l7-6Zm-31-114-3-11 24 6-22-2Z"
      />
      <circle cy="-115" r="4" fill="var(--end-fire)" />
    </g>
  );
}

export function LastHero() {
  return (
    <>
      <Moon x={689} y={183} r={139} eclipse />
      <Hills high />
      <g fill="var(--end-night)">
        <Sword x={508} y={355} s={0.68} angle={-24} />
        <Sword x={538} y={333} s={0.43} angle={10} />
        <Sword x={868} y={331} s={0.58} angle={20} />
        <Sword x={891} y={323} s={0.32} angle={-15} />
        <path d="M203 285 478 350l97-36 19 1 87-21 103 19 42 18 151-24v166H213Z" />
        <g className="end-knight" stroke="var(--end-fire)" strokeWidth="1.4">
          <path d="M666 128q3-30 28-30l20 12 5 31-13 23 24 11 18 57-7 13-14-13-6-29-3 29 8 32-2 21 5 27h-26l2-25-13-37-16 38-2 27h-26l12-35-4-18 12-55-21 31-12 3-7-13 19-47 26-17-11-21Z" />
          <path
            fill="var(--end-mid)"
            d="m664 125 22-31 12 1 21 26-12 10-15-13-13 16Zm-16 48 16 1-11 28-20-3Zm57 1 23-4 12 27-16 5Zm-2 34 7 24-23 7-13-19Z"
          />
          <path d="m637 200 10 5-8 25-13-5ZM724 203l15-7 12 31-15 6Z" />
        </g>
        <Sword x={749} y={333} angle={-2} s={0.72} />
        <g className="end-cape">
          <path
            fill="#9e1c2c"
            d="M714 163c-25-24-67-6-88 14-46 37-73-18-155 20l58 1-35 13 77-7-20 6c47 41 71-3 107 2q-34 17-40 42l20-16-7 17q26-22 57-26l-5-30 17-25 14 4Z"
          />
          <path
            fill="#ff6737"
            d="m710 161-10 3-30-3-51 32q-39 17-88-4 47 12 88-6l28-25 39-10Z"
          />
          <path
            fill="#560f24"
            d="M695 162q-41 12-53 40l-42 14 46-2-1-9 20-12Z"
          />
        </g>
        <g className="end-near">
          <Sword x={487} y={467} s={1.06} angle={23} />
          <Sword x={858} y={466} s={1.17} angle={-20} />
        </g>
      </g>
      <Motes />
    </>
  );
}

export function Devil() {
  return (
    <>
      <Moon r={148} eclipse />
      <g
        transform="translate(690 185)"
        stroke="var(--end-fire)"
        strokeWidth="2"
        fill="none"
      >
        <path
          className="end-sigil"
          pathLength="1"
          d="M0 132-78-107 126 41h-252L78-107ZM0 119-70-96 114 37h-228L70-96Z"
        />
      </g>
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(690 234) scale(${k} 1)`}>
          <g className="end-demon-wing">
            <path
              fill="var(--end-night)"
              stroke="var(--end-fire)"
              strokeWidth="1.6"
              d="M17 75Q83-89 137-91l26-35-5 25q48-40 72-94 2 74-28 105 34 22 54 97-61-47-89-7 38 35 36 76-53-62-71-44-9 35-94 116Z"
            />
            <path
              fill="var(--end-mid)"
              d="M47 65q49-113 112-149l48-38-22 33-33 11 65 26 18 37-86-41 24 69-54-58Z"
            />
          </g>
          <path
            fill="var(--end-night)"
            stroke="var(--end-fire)"
            strokeWidth="2.2"
            d="M-5-49Q6-94 48-82 94-105 73-171q55 44 21 87L59-47Q74-17 55 6L26 36l82 33 46 180H-5"
          />
          <path
            fill="var(--end-mid)"
            d="M79-154q33 40 8 69L56-57 43-80q60-5 36-74ZM0-48l46-23 5 22-25 4L0-24ZM12 27 46 1 39 31Z"
          />
          <path
            className="end-gaze"
            fill="var(--end-light)"
            d="M8-25 44-42Q36-14 8-25Z"
          />
          <path
            fill="var(--end-fire)"
            d="M11 11 33 1l-6 11-4-4-3 6-6-3-1 7L-1 7Z"
          />
          <path
            fill="var(--end-night)"
            d="M-1 34q86 33 148 105l145 54v45H-1Z"
          />
        </g>
      ))}
      <Motes />
    </>
  );
}

function Tower({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-24 245V110l-5-7 7-6L0 12 22 97l7 6-5 7v135ZM-2 34V-5l4-5v44" />
      <path fill="var(--end-mid)" d="M1 15 21 95l-15-6ZM5 105h10v126H5Z" />
      <path
        fill="var(--end-fire)"
        d="M-15 140v-19l3-7 3 7v19Zm12 0v-19l3-7 3 7v19Zm12 0v-19l3-7 3 7v19Zm-12 36v-19l3-7 3 7v19Z"
      />
    </g>
  );
}
export function Vampire() {
  return (
    <>
      <Moon x={683} y={171} r={129} />
      <Hills />
      <g fill="var(--end-night)" className="end-castle">
        <Tower x={671} y={75} s={1.12} />
        <Tower x={735} y={119} s={0.83} />
        <Tower x={612} y={162} s={0.63} />
        <Tower x={586} y={210} s={0.52} />
        <Tower x={786} y={183} s={0.69} />
        <Tower x={823} y={235} s={0.45} />
        <path d="M568 315v-39h56v-58l48 18 31-24 57 31v39l57-15v88Zm-153 81 173-93 105-21 94 16 77 55 138 22v125H390Z" />
        <path d="M651 298v-62l33-41 31 41v62Z" />
        <path d="M675 309v-50q10-28 20 0v50Z" fill="var(--end-fire)" />
        <circle cx="685" cy="227" r="7" fill="var(--end-fire)" />
        <path
          d="M522 400 667 317l-18 8 26-19h20l17 16-27-4-26 22-13-3Z"
          fill="var(--end-mid)"
        />
      </g>
      <g fill="var(--end-night)" className="end-flock">
        {[
          [835, 146, 1],
          [850, 88, 0.44],
          [793, 73, 0.58],
          [541, 130, 0.63],
          [598, 101, 0.33],
          [494, 186, 1.15],
        ].map(([x, y, s]) => (
          <g transform={`translate(${x} ${y}) rotate(-18) scale(${s})`} key={x}>
            <path
              className="end-wing"
              d="M0 27Q-11 4-20 11-34-4-56 4q19-11 17-30 17 21 31 17v-10l8 6 8-6v10q18 3 31-17 0 22 17 30-24-7-36 7-7-6-20 16Z"
            />
          </g>
        ))}
      </g>
      <Motes />
    </>
  );
}
