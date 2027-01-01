import type { ComponentType } from 'react';
import type { Effect } from './reports';
import './village-scenes.css';

// The scene shares a single 336 × 176 viewport. Keep the subject on the
// right so it stays clear of the text even on a narrow phone.
function Glints() {
  return (
    <g fill="var(--glint)">
      {[
        [90, 54, 5],
        [128, 21, 3],
        [282, 33, 6],
        [311, 74, 3],
        [72, 106, 3],
        [297, 124, 5],
        [148, 74, 2],
      ].map(([x, y, r], i) => (
        <g
          key={x}
          transform={'translate(' + x + ' ' + y + ') scale(' + r + ')'}
        >
          <path
            className="event-glint"
            style={{ animationDelay: i * 0.21 + 's' }}
            d="M0-1.5Q.1 0 1 0Q.1.1 0 1.5Q-.1.1-1 0Q-.1 0 0-1.5"
          />
        </g>
      ))}
    </g>
  );
}

function Loaf() {
  return (
    <>
      <defs>
        <linearGradient id="loaf-crust" x2="0" y2="1">
          <stop stopColor="#ffe198" />
          <stop offset=".45" stopColor="#ffa333" />
          <stop offset=".84" stopColor="#c8591b" />
          <stop offset="1" stopColor="#943318" />
        </linearGradient>
      </defs>
      <g className="fresh-loaf">
        <g transform="rotate(-6 210 98)">
          <path
            fill="url(#loaf-crust)"
            stroke="#ffcd69"
            strokeWidth="2"
            d="M125 110c-1-30 34-55 84-55s85 22 85 55c0 22-36 28-85 28s-83-6-84-28Z"
          />
          <path
            fill="#fff0ae"
            d="M130 98q12-40 79-42 59 0 76 26-25-21-77-19-56 1-78 35"
          />
          {[164, 200, 236].map((x, i) => (
            <g
              key={x}
              transform={'translate(' + x + ' ' + (i === 1 ? 56 : 60) + ')'}
            >
              <path fill="#ae4019" d="M-2 7Q12-4 23 1 7 14 6 42-11 27-2 7Z" />
              <path
                fill="#ffe6a5"
                d="M1 5q11-9 22-4Q6 12 6 42 11 15 30 8 24-7 1 5"
              />
              <path fill="#ffbd5f" d="M6 33Q-2 16 15 6 4 20 6 33" />
            </g>
          ))}
          <path
            fill="#f78b2f"
            d="M129 111q10 15 82 13 61-1 79-16-7 21-80 22-71 1-81-19"
          />
          <path
            fill="none"
            stroke="#ffedb4"
            strokeWidth="2.6"
            strokeLinecap="round"
            d="m147 98 3-3m5 10 2-2m28-22 1-3m-4 16 1-2m38-14 2-2m-3 17 1-2m42-16 3 3m1 9 3 2m-19 13 3 2m-59 6 3-1"
          />
        </g>
        <g fill="none" stroke="#fff6ce" strokeWidth="3" strokeLinecap="round">
          {[-30, 0, 30].map((x, i) => (
            <path
              key={x}
              className="bread-steam"
              style={{ animationDelay: i * -0.47 + 's' }}
              d={'M' + (208 + x) + ' 47c9-11-13-15-2-29'}
            />
          ))}
        </g>
      </g>
      <Glints />
    </>
  );
}

function FallenHat() {
  return (
    <>
      <g className="baker-stain" fill="#930f30">
        <path d="M144 139q1-7 35-9l38-5q36-2 45 8 2 9-36 9-13 0-20 5-9 6-25 0t-37-8Z" />
        <ellipse cx="133" cy="140" rx="5" ry="2" />
        <ellipse cx="219" cy="150" rx="7" ry="2.4" />
        <ellipse cx="235" cy="148" rx="3" ry="1.5" />
      </g>
      <g className="baker-hat">
        <g transform="translate(7 -8) rotate(62 211 91)">
          <path
            fill="#f6ece2"
            stroke="#debfc1"
            strokeWidth="2"
            d="M169 139v-48a32 32 0 0 1 13-62c13-31 57-27 64 4a31 31 0 0 1 9 60l-2 46Z"
          />
          <path
            fill="#c2acb5"
            d="M168 85q-20-9-18-32 6 21 30 25l-6 9 6 26 18-30-4 30 25-5 8-47 6 49 15-14c-3-7-4-12-3-19q12 16 34-4-7 17-24 20l-2 46h-84Z"
          />
          <path
            stroke="#dec9c9"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            d="M187 22q-14 15-2 34m58-32q7 12 1 23m-37 25-1 22"
          />
          <path
            fill="#f1dfd8"
            stroke="#b598a7"
            strokeWidth="2"
            d="M164 110q47-19 94 0v28h-94Z"
          />
          <path fill="#b197a6" d="M223 105q17-2 34 6v27l-11-6-20-4Z" />
          <ellipse
            cx="211"
            cy="138"
            rx="47"
            ry="10"
            fill="#493045"
            stroke="#e9cec6"
            strokeWidth="4"
          />
          <g fill="#b61a36">
            <path d="M178 99q1-9 9-10l-7-17 12 13q6-2 8 3l17-5-14 11 4 11-11-6-4 18-5-15-8 9 4-13Z" />
            <circle cx="177" cy="64" r="4" />
            <circle cx="188" cy="122" r="3.5" />
            <circle cx="207" cy="74" r="2.5" />
          </g>
        </g>
      </g>
    </>
  );
}

function CloseSign() {
  return (
    <g transform="translate(140 7) rotate(-14)">
      <defs>
        <linearGradient id="bakery-enamel" x2=".24" y2="1">
          <stop stopColor="#994538" />
          <stop offset=".45" stopColor="#782536" />
          <stop offset="1" stopColor="#45192c" />
        </linearGradient>
      </defs>
      <g className="bakery-sign">
        <path
          d="M-68 51 0 0 68 51"
          stroke="#1d1323"
          strokeWidth="5"
          fill="none"
        />
        <path
          d="M-68 51 0 0 68 51"
          stroke="#c3956f"
          strokeWidth="2.5"
          fill="none"
        />
        <rect
          x="-83"
          y="44"
          width="166"
          height="74"
          rx="9"
          fill="#271621"
          stroke="#120f20"
          strokeWidth="3"
        />
        <rect
          x="-83"
          y="38"
          width="166"
          height="74"
          rx="9"
          fill="url(#bakery-enamel)"
          stroke="#e5ad79"
          strokeWidth="3"
        />
        <path
          d="M-62 45H62M-76 56V97a9 9 0 0 1 9 9H67a9 9 0 0 1 9-9V56"
          stroke="#f5c58b"
          strokeWidth="1.5"
          fill="none"
        />
        {[-68, 68].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="49"
            r="4"
            stroke="#fdcf8e"
            strokeWidth="1.6"
            fill="#2c1b28"
          />
        ))}
        <path d="M-66 68l4 8-4 8-4-8zm132 0 4 8-4 8-4-8z" fill="#ffd796" />
        <text
          textAnchor="middle"
          textLength="106"
          lengthAdjust="spacingAndGlyphs"
          y="90"
          fill="#fff1cd"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontWeight="bold"
          fontSize="43"
        >
          Close
        </text>
      </g>
      <circle r="5" stroke="#80564b" strokeWidth="2" fill="#f8cc91" />
    </g>
  );
}

function ClosedBakery() {
  return (
    <>
      <defs>
        <linearGradient id="bakery-window" x2="0" y2="1">
          <stop stopColor="#343857" />
          <stop offset="1" stopColor="#93a4c4" />
        </linearGradient>
        <linearGradient id="bakery-floor" x2="0" y2="1">
          <stop stopColor="#554257" />
          <stop offset="1" stopColor="#151425" />
        </linearGradient>
      </defs>
      {/* The back window casts a shaft of light across the floorboards. */}
      <path fill="#292035" d="M72-65H336V92H72Z" />
      <path
        fill="url(#bakery-window)"
        stroke="#151425"
        strokeWidth="6"
        d="M229 75V45a39 39 0 0 1 78 0v30Z"
      />
      <path stroke="#252039" strokeWidth="5" d="M268 6v70m-39-35h78" />
      <path stroke="#51405a" strokeWidth="5" d="M218 78h99" />
      <path fill="url(#bakery-floor)" d="M72 89H336V222H72Z" />
      <path
        fill="#b2c7eb"
        opacity=".27"
        d="M241 89h25L88 217H72V156ZM274 89h32l-100 128h-98Z"
      />
      <path
        fill="none"
        stroke="#191728"
        opacity=".55"
        strokeWidth="1.7"
        d="M72 99H336M72 116H336M72 139H336M72 171H336M172 89 72 126m132-37L72 174m159-85-109 128m137-128-17 128m45-128 62 104"
      />
      <ellipse cx="268" cy="138" rx="43" ry="7" fill="#201328" opacity=".7" />
      <g transform="translate(193 85) scale(.38)">
        <FallenHat />
      </g>
      {/* The swinging sign is on the near side of the shop door. */}
      <path fill="#1b1526" d="M59-65H79v310H59zM321-65h18v310h-18Z" />
      <path stroke="#7d4c50" strokeWidth="3" d="M79-65v310M325-65v310" />
      <CloseSign />
    </>
  );
}

function Bakery() {
  return (
    <>
      <path
        fill="#762d17"
        stroke="var(--metal)"
        strokeWidth="9"
        opacity=".65"
        d="M89 133V99a119 119 0 0 1 238 0v34"
      />
      <path
        fill="none"
        stroke="#301b24"
        opacity=".29"
        strokeWidth="9"
        strokeDasharray="3 32"
        d="M89 133V99a119 119 0 0 1 238 0v34"
      />
      <path
        fill="var(--sky)"
        opacity=".7"
        d="M102 136v-34a106 106 0 0 1 212 0v34"
      />
      <path fill="var(--shade)" d="M-80 120h425v150H-80Z" />
      <path
        fill="var(--metal)"
        opacity=".24"
        d="M-80 121h425v35H-80Zm0 38h425v10H-80Z"
      />
      <ellipse
        fill="#100c1b"
        opacity=".35"
        cx="207"
        cy="149"
        rx="111"
        ry="15"
      />
      <ellipse fill="#954019" cx="207" cy="142" rx="105" ry="16" />
      <ellipse
        fill="#ec9d48"
        stroke="var(--metal)"
        strokeWidth="2"
        cx="207"
        cy="136"
        rx="105"
        ry="15"
      />
      <ellipse
        fill="var(--shade)"
        opacity=".4"
        cx="207"
        cy="135"
        rx="83"
        ry="9"
      />
      <path
        fill="var(--glint)"
        d="m157 138 3-4 6 2-1 3zm16-6 3-3 3 4zm62 10 3-4 5 3zm23-10 3-2 2 3zm-56 2 3-3 6 5z"
      />
      <Loaf />
    </>
  );
}

function Blossom({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') scale(' + size + ')'}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <path
          key={angle}
          transform={'rotate(' + angle + ')'}
          fill="url(#memorial-petal)"
          d="M0 1C-9-4-15-18-6-21l6 3 6-3C15-18 9-4 0 1"
        />
      ))}
      <circle r="4.5" fill="#ffca73" />
      <circle r="2" fill="#ffefae" />
    </g>
  );
}

function Memorial() {
  return (
    <>
      <defs>
        <linearGradient id="memorial-petal" x2="0" y2="1">
          <stop stopColor="#fff0ec" />
          <stop offset="1" stopColor="#dc7e99" />
        </linearGradient>
        <radialGradient id="candle-glow">
          <stop stopColor="#ffdb8b" stopOpacity=".92" />
          <stop offset="1" stopColor="#ff925f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="#f6bbc9" strokeWidth="1" fill="none" opacity=".32">
        <circle cx="212" cy="102" r="88" />
        <circle cx="212" cy="102" r="81" strokeDasharray="2 5" />
      </g>
      <ellipse cx="212" cy="151" rx="89" ry="10" fill="#351d3c" opacity=".56" />
      <circle cx="212" cy="49" r="86" fill="url(#candle-glow)" />
      <path fill="#ebb69d" d="M185 75h54v64c0 12-54 12-54 0Z" />
      <path fill="#ffe0b8" d="M189 75h39v68l-39-3Z" />
      <path
        fill="#fff0c7"
        d="M185 74c0-12 54-12 54 0v17c0 7-8 6-8 0-1-9-8-8-9-1v18c0 9-10 9-10 0V95c-1-10-11-10-11 0 0 9-9 9-9 0v-8l-7-4Z"
      />
      <ellipse cx="212" cy="74" rx="23" ry="5" fill="#ffc576" />
      <path stroke="#552542" strokeWidth="3" d="M212 74v-16" />
      <g className="memorial-flame">
        <path fill="#ffa148" d="M212 68c-25-5-9-28-4-49 5 16 35 41 4 49Z" />
        <path fill="#fffcce" d="M212 68c-17-4-4-18 0-29 1 11 16 24 0 29Z" />
      </g>
      <path
        fill="#829890"
        d="M180 146q-45-2-56-32 30 3 56 32m0 0q-37-22-19-52 19 18 19 52m60-2q12-42 54-36-6 26-54 36m10 3q32-19 56-5-29 22-56 5"
      />
      <path
        fill="#211831"
        d="M222 145q-46 2-81-8l12 14-24 9q64-3 93-15m3-5q26 13 73 11l-14 8 16 10q-47-2-75-29"
      />
      <Blossom x={156} y={133} size={0.72} />
      <Blossom x={187} y={139} size={1.13} />
      <Blossom x={267} y={131} size={0.88} />
      <Blossom x={240} y={145} size={0.72} />
      {[109, 153, 287, 314, 122, 260].map((x, i) => (
        <g
          key={x}
          transform={'translate(' + x + ' ' + (23 + (i % 3) * 29) + ')'}
        >
          <path
            className="memorial-petal"
            style={{ animationDelay: i * -0.53 + 's' }}
            fill="#ffc1d1"
            d="M-7 3Q-3-8 7-6 5 5-7 3"
          />
        </g>
      ))}
    </>
  );
}

function Alarm() {
  return (
    <>
      <defs>
        <linearGradient id="warning-brass">
          <stop stopColor="#cf5919" />
          <stop offset=".24" stopColor="#ffd05b" />
          <stop offset=".37" stopColor="#fff39e" />
          <stop offset=".56" stopColor="#ffb737" />
          <stop offset=".84" stopColor="#cf561a" />
          <stop offset="1" stopColor="#ffbd43" />
        </linearGradient>
      </defs>
      <path
        fill="#ff9f38"
        opacity=".22"
        d="m200 90-148-66 123 74L52 91l133 18-107 61 126-42 48 78-15-99 116 59-80-79 68-43-92 20 50-88Z"
      />
      <g
        className="alarm-waves"
        stroke="#ffcc6e"
        fill="none"
        strokeLinecap="round"
      >
        <path strokeWidth="5" d="M139 51q-25 20-22 48m163-45q21 15 20 45" />
        <path strokeWidth="3" d="M120 39Q92 63 98 104m198-65q29 25 23 64" />
      </g>
      <g transform="rotate(-12 210 87)">
        <g className="alarm-bell" stroke="#692012" strokeWidth="3">
          <circle
            cx="210"
            cy="32"
            r="13"
            fill="none"
            stroke="url(#warning-brass)"
            strokeWidth="8"
          />
          <path
            fill="url(#warning-brass)"
            d="M150 122c0-15 13-11 14-40 2-62 90-62 92 0 1 29 14 25 14 40Z"
          />
          <ellipse fill="#802816" cx="210" cy="123" rx="58" ry="14" />
          <ellipse
            fill="#3e1220"
            cx="210"
            cy="125"
            rx="43"
            ry="8"
            stroke="none"
          />
          <g className="alarm-clapper">
            <path stroke="#ed8c2d" strokeWidth="7" d="M210 116v20" />
            <circle cx="210" cy="140" r="12" fill="url(#warning-brass)" />
          </g>
          <path
            stroke="url(#warning-brass)"
            fill="none"
            strokeWidth="9"
            d="M150 123c0-22 120-22 120 0"
            strokeLinecap="round"
          />
          <path
            stroke="#ffed89"
            fill="none"
            strokeWidth="3"
            d="M164 98q44-13 92 0M176 64q34-9 68 0"
          />
        </g>
      </g>
      <Glints />
    </>
  );
}

function Burst({
  x,
  y,
  size,
  color,
  delay,
}: {
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
}) {
  return (
    <g
      transform={'translate(' + x + ' ' + y + ') scale(' + size + ')'}
      color={color}
    >
      <path
        className="firework-trail"
        style={{ animationDelay: delay + 's' }}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        pathLength="1"
        d="M14 175Q-13 73 0 0"
      />
      <g
        className="firework-burst"
        style={{ animationDelay: delay + 0.38 + 's' }}
        fill="currentColor"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={'rotate(' + i * 30 + ')'}>
            <path d="M0-17Q-3-45 3-53Z M-4-15Q-15-35-9-44Z" />
            <circle cx="4" cy="-58" r="2.2" />
            <circle cx="-11" cy="-48" r="1.6" fill="#fff1b9" />
            <path
              stroke="#fff1b9"
              strokeWidth="1.7"
              strokeLinecap="round"
              d="M0-6v-6m0-5v-6"
            />
          </g>
        ))}
        <circle r="5" fill="#fffce5" />
      </g>
    </g>
  );
}

function Fireworks() {
  return (
    <>
      <Glints />
      <Burst x={129} y={90} size={0.68} color="#67f5ee" delay={0.18} />
      <Burst x={215} y={63} size={0.98} color="#ffcc5c" delay={0} />
      <Burst x={294} y={97} size={0.76} color="#ff8cbe" delay={0.39} />
      <path
        fill="#342c65"
        d="M0 117l49 9 61-17 56 24 79-19 54 14 52-22v150H0Z"
      />
      <path
        fill="#151735"
        d="M0 156l86-17v-10l27-21 25 21h-5v10l24 6v-26h-4l11-32 12 32h-4v25l20-16 22 17h-4v10l34-6v-16h-4l23-17 24 17h-4v10l16-14 12 10v-18h6v20l25-8v135H0Z"
      />
      <path
        fill="#fff0ab"
        d="M108 131h7v7h-7zm53-7q3-6 7 0v7h-7zm24 22h5v6h-5zm10 0h5v6h-5zm65-16h6v9h-6zm35 14h7v6h-7z"
      />
    </>
  );
}

function Revival() {
  return (
    <>
      <defs>
        <radialGradient id="revive-light">
          <stop stopColor="#bcffcd" stopOpacity=".78" />
          <stop offset="1" stopColor="#36e3be" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="revive-heart" x2=".3" y2="1">
          <stop stopColor="#91fff2" />
          <stop offset=".45" stopColor="#21cdab" />
          <stop offset="1" stopColor="#087b81" />
        </linearGradient>
        <linearGradient id="revive-feathers" x2="0" y2="1">
          <stop stopColor="#fffbd8" />
          <stop offset=".65" stopColor="#e7fff9" />
          <stop offset="1" stopColor="#8edbcf" />
        </linearGradient>
      </defs>
      <ellipse cx="210" cy="88" rx="132" ry="116" fill="url(#revive-light)" />
      <g fill="none" stroke="#afffe1">
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            className="revival-ripple"
            style={{ animationDelay: i * 0.5 + 's' }}
            cx="210"
            cy="149"
            rx="82"
            ry="12"
          />
        ))}
        <ellipse cx="210" cy="149" rx="49" ry="6" opacity=".55" />
      </g>
      <g className="revival-rise">
        <g transform="translate(210 83)">
          <ellipse
            cy="-52"
            rx="30"
            ry="6"
            fill="none"
            stroke="#fff09f"
            strokeWidth="4"
            transform="rotate(-7)"
          />
          {[-1, 1].map((side) => (
            <g key={side} transform={'scale(' + side + ' 1)'}>
              <g className="revival-wing">
                <path
                  fill="url(#revive-feathers)"
                  stroke="#fffadd"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  d="M16 9C34-31 65-6 102-48Q103-16 77-5L90-9Q82 13 57 14L69 16Q59 30 29 25Z"
                />
                <path
                  fill="#55b6b1"
                  opacity=".65"
                  d="M31 5C53-13 75-7 94-28C79-6 60-6 31 5ZM33 14C52 4 61 9 79 0Q67 13 33 14Z"
                />
              </g>
            </g>
          ))}
          <g className="revival-heart">
            <path
              fill="url(#revive-heart)"
              stroke="#fff9c7"
              strokeWidth="3"
              d="M0 45C-11 36-48 12-48-11C-48-39-14-46 0-23C14-46 48-39 48-11C48 12 11 36 0 45Z"
            />
            <path
              fill="none"
              stroke="#fff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="revival-pulse"
              pathLength="1"
              d="M-34 2h15l7-12 9 26 10-36 8 22h18"
            />
          </g>
        </g>
      </g>
      <Glints />
    </>
  );
}

export const villageScenes: Partial<Record<Effect, ComponentType>> = {
  revival: Revival,
  bread: Bakery,
  bakerDeath: ClosedBakery,
  drawGirl: Memorial,
  fireworks: Fireworks,
  trouble: Alarm,
};
