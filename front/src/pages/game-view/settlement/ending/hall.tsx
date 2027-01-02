import { Hills, Moon, Motes } from './landscape';

function Candle({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path fill="var(--end-mid)" d="M-10 72V0h20v72Z" />
      <path
        fill="var(--end-light)"
        d="M-10 18V1q6-6 20-1v42L5 14 0 24l-3-19Z"
      />
      <g className="end-flame" style={{ animationDelay: (-x % 7) / 10 + 's' }}>
        <circle fill="url(#end-glow)" r="50" cy="-12" opacity=".71" />
        <path
          fill="var(--end-light)"
          d="M0-3q-10-2-5-14l8-19q-4 10 3 20Q10-6 0-3Z"
        />
      </g>
    </g>
  );
}

export function Chapel() {
  return (
    <>
      <g transform="translate(687 162)">
        <circle
          r="148"
          fill="var(--end-night)"
          stroke="var(--end-light)"
          strokeWidth="4"
        />
        <g className="end-rose">
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 30})`}>
              <path
                d="M0-135Q59-86 0-22-59-86 0-135"
                fill={i % 2 ? 'var(--end-fire)' : 'var(--end-mid)'}
                stroke="var(--end-light)"
                strokeWidth="3"
              />
              <path
                d="M0-124Q29-85 0-63-29-85 0-124"
                fill={i % 2 ? '#ffefbe' : '#fa8767'}
              />
              <circle r="8" cy="-126" cx="33" fill="var(--end-fire)" />
            </g>
          ))}
          <circle
            r="61"
            fill="url(#end-disk)"
            stroke="var(--end-night)"
            strokeWidth="9"
          />
        </g>
        <circle r="48" fill="#fff1b9" />
        <path
          d="M-6-48H6v31h23v10H6v54H-6V-7h-23v-10h23Z"
          fill="var(--end-night)"
        />
      </g>
      <path
        fill="var(--end-night)"
        d="M0 0h591q-79 61-71 182v170H0Zm960 0H780q81 59 75 179v173h105ZM440 301H960v167H440Z"
      />
      <path fill="var(--end-mid)" d="M450 0h38v311h-38ZM919 0h25v329h-25Z" />
      <path
        className="end-beams"
        d="M600 64 328 404h128L640 124ZM783 73l189 259-31 73L724 107Zm-83 61 65 310H542Z"
        fill="var(--end-light)"
        opacity=".3"
      />
      {[528, 578, 626, 747, 794, 850].map((x, i) => (
        <Candle key={x} x={x} y={i % 2 ? 268 : 287} s={0.6} />
      ))}
      <g className="end-near" fill="var(--end-night)">
        {[433, 512, 609, 689, 774, 868, 941].map((x, i) => (
          <path
            key={x}
            transform={`translate(${x} ${i === 3 ? 248 : 321 + (i % 2) * 18}) scale(${i === 3 ? 1.5 : 1})`}
            d="M-58 160q12-58 28-88-20-26 30-72 50 50 30 72 22 27 28 88Z"
            stroke="var(--end-mid)"
            strokeWidth="3"
          />
        ))}
      </g>
      <Motes />
    </>
  );
}

export function Balance() {
  return (
    <>
      <Moon r={139} y={198} rays />
      <Hills />
      <g
        transform="translate(690 132)"
        fill="var(--end-night)"
        stroke="var(--end-light)"
        strokeWidth="2"
      >
        <path d="M-7-24 0-56 7-24 18 183 52 204h21v14H-73v-14h21l34-21Z" />
        <g className="end-balance">
          <path d="M-169 35Q-134 56-49 4Q0-33 48 4q78 45 121 31l-6 13q-61 20-138-40Q0-3-29 11-105 69-162 49Z" />
          {[-145, 145].map((x) => (
            <g key={x} transform={`translate(${x} 43)`}>
              <g className="end-plate">
                <path
                  d="M-56 103 0 0l56 103M0 0v106"
                  fill="none"
                  stroke="var(--end-night)"
                  strokeWidth="3"
                />
                <path d="M-61 101H61Q40 137 0 136t-61-35Z" />
                <path fill="var(--end-light)" d="M-48 107h75l-55 10Z" />
              </g>
            </g>
          ))}
        </g>
        <circle r="20" />
        <use href="#end-star" stroke="none" fill="var(--end-light)" />
      </g>
      <Motes />
    </>
  );
}

export function EmptyBox() {
  return (
    <>
      <Moon y={215} r={134} />
      <Hills />
      <g transform="translate(681 228)">
        <path fill="var(--end-mid)" d="m-103 0 38-37H71l44 33-2 120-214 11Z" />
        <path
          fill="var(--end-night)"
          d="M-110 0H115l-6 16h-6v121h-206V15h-7Z"
        />
        <path fill="var(--end-night)" d="m-49-20 102-1 10 8H-53Z" />
        <path
          d="M-90 18H90v97H-90ZM-110 1h224"
          stroke="var(--end-light)"
          fill="none"
        />
        <circle
          r="29"
          cy="50"
          fill="var(--end-mid)"
          stroke="var(--end-light)"
        />
        <path fill="var(--end-light)" d="M-8 48a8 8 0 1 1 13 7l3 11H-8l3-11Z" />
        <g className="end-ballot">
          <path d="m-51-102 17-78 89 19-19 82Z" fill="#fff1ce" />
          <path
            d="m-44-108 15-62 76 16-15 66Z"
            stroke="var(--end-mid)"
            fill="none"
          />
        </g>
      </g>
      <Candle x={842} y={283} />
      <Candle x={533} y={293} s={0.67} />
      <path fill="var(--end-night)" d="M0 331H960v136H0Z" />
      <Motes snow />
    </>
  );
}
