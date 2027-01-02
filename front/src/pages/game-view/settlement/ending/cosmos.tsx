import { Motes } from './landscape';

export function Collapse() {
  return (
    <>
      <g transform="translate(690 202)">
        <g className="end-atom">
          {[0, 60, 120].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <ellipse
                rx="196"
                ry="77"
                fill="none"
                stroke="var(--end-light)"
                strokeWidth="1.75"
              />
              <circle cx="196" r="9" fill="var(--end-light)" />
              <circle cx="-196" r="5" fill="white" />
            </g>
          ))}
        </g>
        <circle
          className="end-void"
          r="112"
          fill="#09061e"
          stroke="var(--end-light)"
          strokeWidth="5"
        />
        <g transform="rotate(-21) scale(1 .21)">
          <circle
            r="206"
            stroke="var(--end-light)"
            strokeWidth="8"
            fill="none"
          />
          <circle
            className="end-vortex"
            r="174"
            stroke="#fff"
            strokeDasharray="261 21 62 43 22 9"
            strokeWidth="16"
            fill="none"
          />
        </g>
        <g transform="rotate(-21)">
          <path d="M-100 0a100 100 0 0 1 200 0" fill="#09061e" />
        </g>
        <g className="end-fragments" fill="var(--end-light)">
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              d="M-9-7 14-13 0 8Z"
              transform={`rotate(${i * 27}) translate(0 ${159 + ((i * 67) % 75)}) scale(${(i % 3) * 0.32 + 0.32})`}
            />
          ))}
        </g>
      </g>
    </>
  );
}

export function Orbit({ breach = false }) {
  return (
    <>
      <circle
        fill="url(#end-stone)"
        cx="818"
        cy="693"
        r="428"
        stroke="var(--end-light)"
        strokeWidth="7"
      />
      <circle
        fill="none"
        cx="818"
        cy="693"
        r="440"
        stroke="var(--end-light)"
        opacity=".35"
      />
      <path
        fill="var(--end-fire)"
        opacity=".42"
        d="m520 396 91-61 47-21 37 10-52 7-17 42 39 11 17 39-173 9Zm211-111 39-9 137 6 55 54v58l-58-9-4-58-76-7-47 15Z"
      />
      <g
        transform={
          breach
            ? 'translate(677 173) rotate(29)'
            : 'translate(716 162) rotate(-28)'
        }
      >
        <g className={breach ? 'end-impact' : 'end-ship'}>
          <g className="end-jet" fill="var(--end-light)">
            <path d="m-99-11-191 11 191 11Z" />
            <path d="m-93-17-111-23 103 12Zm0 34-111 23 103-12Z" />
          </g>
          <path
            fill="var(--end-night)"
            d="M-112-41h64l-51-62 44 1L34-36 161-2 55 26-55 88h-41l53-57h-69Z"
            stroke="var(--end-light)"
            strokeWidth="3"
          />
          <path fill="#d5e5ef" d="M-103-34h57l91 6 108 26-117-9-88 3-48-10Z" />
          <path fill="var(--end-mid)" d="M64-8 23 19-46 70h-23l52-58-40-8Z" />
          <path fill="var(--end-fire)" d="m-35-92 91 64-41 5-60-42Z" />
          <path
            fill="var(--end-light)"
            d="M56-20 106-6 62-5l-36-12Zm-150 0-43-8v12l43 6Zm0 30-43 8v12l43-8Z"
          />
          {breach && (
            <>
              <circle r="90" fill="url(#end-glow)" className="end-explosion" />
              <path
                fill="var(--end-light)"
                d="M-15-134 5-23l53-15L22 2l28 66-53-48-52 28 34-53-31-40 51 13Z"
              />
              <g className="end-debris" fill="var(--end-night)">
                {Array.from({ length: 13 }, (_, i) => (
                  <path
                    key={i}
                    transform={`rotate(${i * 97}) translate(0 ${73 + i * 8})`}
                    d="M-8-5h12l-9 16Z"
                  />
                ))}
              </g>
            </>
          )}
        </g>
      </g>
      <Motes />
    </>
  );
}
