// The plate is 960 × 460. The focal point (690, 210) stays visible when
// the narrow layout crops the left part of the landscape above the title.
export function Sky() {
  return (
    <>
      <defs>
        <radialGradient id="end-sky" cx=".72" cy=".52" r=".71">
          <stop stopColor="var(--end-light)" />
          <stop offset=".33" stopColor="var(--end-fire)" />
          <stop offset=".69" stopColor="var(--end-mid)" />
          <stop offset="1" stopColor="var(--end-night)" />
        </radialGradient>
        <linearGradient id="end-disk" x2=".12" y2="1">
          <stop stopColor="#fffef1" />
          <stop offset=".6" stopColor="var(--end-light)" />
          <stop offset="1" stopColor="var(--end-fire)" />
        </linearGradient>
        <linearGradient id="end-stone" x2=".1" y2="1">
          <stop stopColor="var(--end-mid)" />
          <stop offset="1" stopColor="var(--end-night)" />
        </linearGradient>
        <radialGradient id="end-glow">
          <stop stopColor="var(--end-light)" />
          <stop offset="1" stopColor="var(--end-fire)" stopOpacity="0" />
        </radialGradient>
        <path id="end-star" d="M0-13Q1-1 9 0Q1 1 0 13Q-1 1-9 0Q-1-1 0-13" />
        <path
          id="end-pine"
          d="m0-74-8 25 4-3-9 21 6-3-11 21 9-6L-21 0H21L9-19l9 6-11-21 6 3-9-21 4 3Z"
        />
        <g id="end-bird">
          <path d="M-24-13Q-9-15 0-2Q7-12 23-10Q8-7 1 4L-3 3Q-8-9-24-13" />
        </g>
      </defs>
      <path fill="url(#end-sky)" d="M0 0H960V460H0Z" />
      <g fill="#fff5dc" className="end-stars">
        {Array.from({ length: 74 }, (_, i) => (
          <circle
            key={i}
            cx={230 + ((i * 97) % 730)}
            cy={((i + 53) * (i + 17)) % 218}
            r={0.42 + (i % 5) * 0.2}
            opacity={0.24 + (i % 7) * 0.09}
          />
        ))}
        {[
          [536, 72],
          [912, 93],
          [462, 172],
          [794, 34],
          [853, 211],
        ].map(([x, y], i) => (
          <use
            key={x}
            href="#end-star"
            transform={`translate(${x} ${y}) scale(${0.45 + (i % 3) * 0.18})`}
          />
        ))}
      </g>
    </>
  );
}

export function Moon({
  x = 690,
  y = 185,
  r = 132,
  eclipse = false,
  rays = false,
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 132})`}>
      <g className="end-moon">
        <circle r="268" fill="url(#end-glow)" opacity=".55" />
        {rays && (
          <g className="end-rays" fill="var(--end-light)" opacity=".27">
            {Array.from({ length: 18 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${i * 20})`}
                d="M-16 93 23 123 93 460Z"
              />
            ))}
          </g>
        )}
        <g className="end-orbit" fill="none" stroke="var(--end-light)">
          <circle r="155" opacity=".45" strokeDasharray="312 20 78 8 142 56" />
          <circle r="149" opacity=".68" />
          <circle r="166" strokeDasharray="1 9" strokeWidth="3" opacity=".4" />
          {[0, 90, 180, 270].map((a) => (
            <use
              key={a}
              href="#end-star"
              fill="var(--end-light)"
              transform={`rotate(${a}) translate(0 -149)`}
            />
          ))}
        </g>
        <circle r="132" fill="url(#end-disk)" />
        {eclipse && (
          <circle
            className="end-eclipse"
            cy="-5"
            cx="-4"
            r="129"
            fill="var(--end-night)"
          />
        )}
      </g>
    </g>
  );
}

export function Hills({ high = false }) {
  return (
    <>
      <g className="end-haze" fill="var(--end-light)" opacity=".29">
        <path d="M353 152q48-17 95-13l33-9 71 11 77 4-70 6ZM766 119l45-7 18-6 32 2 42-10 70 14 28 5Z" />
        <path d="M205 204q130-27 166-15l13-4 94 8 76 2 68 8zm538 42 90-14 18-7 44 1 60-9 77 27Z" />
      </g>
      <g transform={high ? 'translate(0 -48)' : undefined}>
        <g className="end-ridges">
          <path
            fill="var(--end-mid)"
            opacity=".48"
            d="M0 295 287 136l72 37 29-4 104 76 35-8 78 41 58-34 53 25 54-21 38 6 101-67 19 7 52-36v360H0z"
          />
          <path
            fill="url(#end-stone)"
            opacity=".68"
            d="M0 310 281 231l72 19 55-28 98 61 34-13 72 20 34 26 73-13 34-17 50-14 54-35 15 6 88-40v321H0Z"
          />
          <path
            fill="var(--end-light)"
            opacity=".25"
            d="m408 222 22 14-13-3 13 13-24-12-21 3zm449 15-9 13 9-4 8 5-3-11 10 3zm-316 33 20 6-15 1-12 10z"
          />
          <g fill="var(--end-mid)">
            {Array.from({ length: 42 }, (_, i) => (
              <use
                key={i}
                href="#end-pine"
                transform={`translate(${330 + i * 16} ${309 + 26 * Math.sin(i / 10)}) scale(${0.2 + ((i * 3) % 7) * 0.07})`}
              />
            ))}
          </g>
          <path
            fill="url(#end-stone)"
            d="M0 280q261-16 394 22t211 19q178-49 355-49v260H0Z"
          />
        </g>
      </g>
    </>
  );
}

export function Birds({ x = 695, y = 135, reverse = false, count = 6 }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${reverse ? -1 : 1} 1)`}
      fill="var(--end-night)"
    >
      <g className="end-flock">
        {Array.from({ length: count }, (_, i) => (
          <g
            key={i}
            transform={`translate(${i * 22} ${-i * 8 + ((i * 23) % 31)}) scale(${0.32 + ((i * 17) % 5) * 0.14})`}
          >
            <use
              href="#end-bird"
              className="end-wing"
              style={{ animationDelay: i * -0.17 + 's' }}
            />
          </g>
        ))}
      </g>
    </g>
  );
}

export function Motes({ petals = false, snow = false }) {
  return (
    <g
      fill="var(--end-light)"
      className={petals || snow ? 'end-falling' : 'end-rising'}
    >
      {Array.from({ length: 33 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${405 + ((i * 179) % 565)} ${26 + ((i * 73) % 413)}) rotate(${i * 43}) scale(${0.45 + (i % 7) * 0.13})`}
        >
          <path
            className="end-mote"
            style={{ animationDelay: (i % 11) * -0.36 + 's' }}
            opacity={0.48 + (i % 4) * 0.14}
            d={
              petals
                ? 'M-8 1Q-1-7 6-3L4-1 7-1Q5 6-8 1'
                : snow
                  ? 'M-2-2h4v4h-4z'
                  : 'm0-6 2 6-3 5-1-6Z'
            }
          />
        </g>
      ))}
    </g>
  );
}
