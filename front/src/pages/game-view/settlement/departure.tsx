import { PlayerRef, usePlayers } from '../players/focus';
import { cleanText } from '../players/directory';
import type { Departure } from './reports';
import './departure.css';

function Village() {
  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient id="ex-sky" x2=".22" y2="1">
          <stop stopColor="#123c54" />
          <stop offset=".31" stopColor="#468393" />
          <stop offset=".56" stopColor="#f2bc79" />
          <stop offset=".82" stopColor="#e37740" />
          <stop offset="1" stopColor="#984135" />
        </linearGradient>
        <radialGradient id="ex-glow">
          <stop stopColor="#fffdda" />
          <stop offset=".52" stopColor="#ffdd79" stopOpacity=".86" />
          <stop offset="1" stopColor="#ffc363" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ex-sun" x2="0" y2="1">
          <stop stopColor="#fffdeb" />
          <stop offset="1" stopColor="#ffe897" />
        </linearGradient>
        <path id="ex-tree" d="M-2 0v-10q-6-3-2-31l4-38q9 56 4 69L2-8v8Z" />
        <g id="ex-house">
          <path fill="#b76637" d="M0 0v-54l28-31 28 31V0Z" />
          <path fill="#f5a852" d="m28-85 28 31V0H28Z" />
          <path fill="#582f28" d="m-5-53 31-35 49 1 23 33H55L26-82 2-53Z" />
          <path fill="#8c4732" d="M55-54h39V0H55Z" />
          <path
            fill="#462d2a"
            d="M9-45h7v14H9zm22 0h7v14h-7zm32 0h6v13h-6zm17 0h6v13h-6zM16 0v-17a7 7 0 0 1 14 0V0Z"
          />
        </g>
      </defs>
      <rect width="840" height="506" fill="url(#ex-sky)" />
      <circle cx="368" cy="272" r="350" fill="url(#ex-glow)" />
      <g className="ex-clouds" fill="#fff6cf" opacity=".46">
        <path d="m-5 195 96 5 38-5 173 12-102 2 81 9-189-7 22-5-119-4ZM45 232l44-5 69 5-43 2 24 3zM36 128l45-6 26 6 87 2 73 13-157-10z" />
        <path d="m586 229 133-46 28 1 89-32 133-11-143 37 59-5-128 28 45-15zM641 246l163-40-10 5 120-20-98 27zM755 89l158-56-2 15Z" />
      </g>
      <circle cx="368" cy="272" r="137" fill="url(#ex-sun)" />
      <path
        fill="#ffd980"
        opacity=".65"
        d="m0 320 93-19 5 4 71-6 38 7 122-16-105 22 27 2-251 42ZM450 311l91-15 37 7 262-59v20l-261 51 51-16Z"
      />
      <path
        fill="#d97545"
        d="M0 320 93 286l50 41 35-6 48 40 34-18 92 46 54-15 91 30 26-24 81 8 121-69 39 7 76-56v250H0Z"
      />
      <path
        fill="#9a4734"
        d="M0 363 204 389l53-18 62 48 65-9 109 38 206-65 67 3 74-68v190H0Z"
      />
      {[69, 145, 211, 288, 336, 424, 484, 570, 637, 690, 754].map((x, i) => (
        <use
          key={x}
          href="#ex-house"
          transform={
            'translate(' + x + ' 490) scale(' + (0.7 + (i % 3) * 0.29) + ')'
          }
        />
      ))}
      <g fill="#4c312c">
        {[
          38, 133, 154, 183, 194, 249, 290, 298, 399, 522, 590, 631, 681, 718,
          774,
        ].map((x, i) => (
          <use
            key={x}
            href="#ex-tree"
            transform={
              'translate(' + x + ' 483) scale(' + (1 + (i % 4) * 0.3) + ')'
            }
          />
        ))}
      </g>
      <g transform="translate(111 217) rotate(-10)">
        <path
          fill="#4a2a28"
          d="M-33 295V97h-6l14-16V42L0-12l25 54v39l14 16h-6v198Z"
        />
        <path
          fill="#e88a43"
          d="M11 97h22v198H11zm-6-53h20v37H5ZM0-12l25 54H6Z"
        />
        <path
          fill="#291f23"
          d="M-30 44-1-19 14 44ZM-42 97l16-17H6l10 17Zm23-21V58a8 8 0 0 1 16 0v18zm30 0V58a5 7 0 0 1 10 0v18z"
        />
        <path stroke="#261f24" strokeWidth="3" d="M0-9V-44m-9 10H9" />
        <circle cx="-11" cy="128" r="15" fill="#ffb454" />
        <path
          stroke="#472528"
          strokeWidth="2.5"
          fill="none"
          d="m-11 116v12l8 6"
        />
      </g>
      <path
        fill="#241f25"
        d="M0 273 36 266l56 67-18 2 22 61 62 15 73 95H0Zm840 39-27 28V307l-19 8v37l-61 38 13-2-50 118h144Z"
      />
      <path
        fill="#78402d"
        d="m36 274 29 61-41-50-24 5v-11Zm43 126 50 11 61 95H84Zm697-38 28-16-24 109-51 36Z"
      />
      <path
        fill="#ffbd58"
        d="m0 335 23 6 12 27-24-7Zm44 13 10 3 10 24-10-4zm68 87 12 3 15 29-17-8zm662-53 15-9-9 27-14 10Z"
      />
      <path
        fill="none"
        stroke="#452b25"
        strokeWidth="2.5"
        d="M189 249q9-3 16 3 4-12 19-13m-3 41q6-2 10 2 2-8 11-10m-2-54q7 0 9 3 3-8 14-11"
      />
      <g fill="#121b22">
        <path d="M0 506v-93l28-18 20-13-5-10-10-1-14-36 9-18 29-9 16 13 8 20 9 4-2 8 4 13-10 9 6 11 23 5 32 28 29 87Z" />
        <path
          d="m73 321 8 20 9 4-2 8-8-8zm11 64 28 5 22 26-31-20Z"
          fill="#ffa442"
        />
        <path d="m82 474 73-41 85-84 7-19 9-6 22-20 5 3-17 22 13-3 2 5-7 4-6 14-12 8-68 98-68 51Z" />
        <path d="M113 506v-31l32-20 12-3 1-15-10-20 3-10 13-8 20 1 10 14 7 4-1 14-9 8 3 11 37 12 18 43ZM688 506l25-49 35-21 3-9-17-18 5-5-4-15 15-17 28 6 9 28-8 18 6 9 34 11 21 27v35Z" />
        <path d="m840 506-82-32 23-66 22-15-2-11-11-7-5-25-6-2 9-16 16-15 23 1 13 8Z" />
        <path
          d="m193 413 8 5-1 14-2-13zm-16 15 62-79-4 12zm598-9 6-20 20-12 1 6-19 11ZM163 398l18 1 10 11-13-8Z"
          fill="#f5a053"
        />
      </g>
    </g>
  );
}

function Helicopter() {
  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient id="ex-paint" x2=".05" y2="1">
          <stop stopColor="#8da7ac" />
          <stop offset=".15" stopColor="#344c58" />
          <stop offset=".6" stopColor="#101f2c" />
          <stop offset=".65" stopColor="#22333b" />
          <stop offset="1" stopColor="#060e17" />
        </linearGradient>
        <linearGradient id="ex-glass" x2=".36" y2="1">
          <stop stopColor="#bde5dd" />
          <stop offset=".21" stopColor="#629eaf" />
          <stop offset=".67" stopColor="#21384b" />
          <stop offset=".83" stopColor="#102c39" />
          <stop offset="1" stopColor="#eca551" />
        </linearGradient>
        <linearGradient id="ex-beam" x2="0" y2="1">
          <stop stopColor="#fffdea" stopOpacity=".86" />
          <stop offset="1" stopColor="#fffaba" stopOpacity="0" />
        </linearGradient>
        <path id="ex-blade" d="M15-9 292-7l24 13L56 11 13 4Z" />
      </defs>
      <path fill="url(#ex-beam)" d="M644 145h13l176 257-279 20Z" opacity=".6" />
      <g fill="#0c1721">
        <path d="M469 62l19-24 59-3 18 24zm29-6 2-33 12-1 8 31Z" />
        <path
          d="m269 61-32-55 16-2 41 42 32 7 126 21-24 42-141-47-20 20-14-1Z"
          fill="url(#ex-paint)"
        />
        <path d="M271 56 427 87l-6 10-133-33-19 15Z" />
        <path d="m335 64-46 17-29-5 49-17Z" />
        <path d="m267 50 127 26-1 3-122-26Z" fill="#e7b770" />
        <g transform="translate(267 52) rotate(-9) scale(.82 1)">
          <circle r="41" fill="#0c1624" opacity=".15" />
          <g className="ex-tail">
            <path d="m0 0-8-39 9-2L5 0l8 39-10 2Zm0 0 39-8 2 9L0 5l-39 8-2-10Z" />
            <path
              d="m-9-36 12-2m-42 46 10-1M36-3l-1-5M4 38l9-2"
              stroke="#ffcc73"
              strokeWidth="4"
            />
          </g>
          <circle r="6" stroke="#91866f" strokeWidth="2" />
        </g>
        <g transform="translate(508 25) rotate(-5) scale(1 .13)">
          <circle r="313" fill="#0b1823" opacity=".18" />
          <circle
            r="295"
            fill="none"
            stroke="#d6e8d8"
            strokeWidth="3"
            opacity=".55"
          />
          <g className="ex-rotor">
            {[0, 90, 180, 270].map((angle) => (
              <use
                key={angle}
                href="#ex-blade"
                transform={'rotate(' + angle + ')'}
              />
            ))}
            <path
              fill="none"
              stroke="#fff8ce"
              strokeWidth="6"
              d="M308 0a308 308 0 0 0-47-164M-308 0a308 308 0 0 0 47 164"
            />
            <circle r="22" />
          </g>
        </g>
        <path d="m497 22 20-3 7 6-3 6-24 3-7-5Z" />
        <path
          d="M366 87 382 62l43-12 47-3 25-5 75-6 28 14 54 15 49 47-7 19-74 12-143 4-110-35Z"
          fill="url(#ex-paint)"
        />
        <path d="m375 69 8-11 38-8 55-5-9 8-54 5Z" fill="#9eb2ae" />
        <path d="m370 70 47-10-7 15-52 9Z" />
        <path d="m425 59 32-3-6 12-30 4Z" fill="#111e29" stroke="#4f6875" />
        <path
          d="M374 80q2-15 42-13l144-16 35-4q24-1 48 10l46 26q31 18 23 38-5 16-25 24l-71 11-138 2-76-20-44-37Z"
          fill="url(#ex-paint)"
        />
        <path
          d="M362 97l38 23 143 6 166-14 3 9-4 9-195 13-102-11-26-11Z"
          fill="#c28a48"
        />
        <path
          d="m403 135 140 2 163-12-21 21-54 16-119 2-49-8Z"
          fill="#070f18"
        />
        <path
          d="m455 141 85 4 104-8-44 12-85 4ZM392 131l136 5 137-9-25 4-111 10Z"
          fill="#2e414b"
        />
        <path
          d="m528 72 66-11 5 45-47 6-20-9ZM603 60q27-7 68 21l21 17-81 8Z"
          fill="url(#ex-glass)"
          stroke="#091420"
          strokeWidth="5"
        />
        <path
          d="m541 73 46-7-45 25zm71-10 28 4 24 12-39 7Zm41 38 34-5-19-9Z"
          fill="#d1eee9"
          opacity=".42"
        />
        <path
          d="M596 54l10 66-70 6-18-57 11-7ZM468 69l39-5 19 58h-47Z"
          fill="none"
          stroke="#070f18"
          strokeWidth="2"
        />
        <path d="m473 75 29-5 9 35-29 2Z" fill="url(#ex-glass)" />
        <path
          d="m377 88 85-17 14 55-80-1Z"
          stroke="#52616b"
          strokeWidth="3"
          fill="#030b12"
        />
        <path d="m385 89 62-13 5 29-59 2Z" fill="#152632" />
        <path d="M408 119v-15l23-8 8 10v13Zm35-44 15 42h8l-11-43Z" />
        <path
          d="M551 117h17m-56-6h-9M398 125h83"
          stroke="#c6d2c8"
          strokeWidth="2"
        />
        <path d="m652 138 23-1-7 12-15 4-12-5Z" />
        <ellipse cx="652" cy="150" rx="9" ry="4" fill="#fff6cd" />
        <circle cx="652" cy="150" r="29" fill="url(#ex-glow)" opacity=".55" />
        <path
          fill="none"
          stroke="#111923"
          strokeWidth="7"
          d="M521 155 543 178M643 153l14 16m-154 8 168-8q21-3 23-12"
        />
        <path
          fill="none"
          stroke="#0a141d"
          strokeWidth="9"
          strokeLinecap="round"
          d="m467 134-22 47m151-41-18 38M387 181l215-3q23 0 27-12"
        />
        <path
          fill="none"
          stroke="#a9b9b2"
          strokeWidth="2"
          d="M389 178l214-3q18 1 25-11m-165-28-19 41m147-37-16 34"
        />
        <path
          d="M390 121v25h48v-23"
          stroke="#0c1822"
          strokeWidth="6"
          fill="none"
        />
        <path d="M390 122v19m48-18v18" stroke="#d0a162" strokeWidth="2" />
        <g className="ex-beacon" fill="#fe5c3c">
          <circle cx="243" cy="6" r="4" />
          <circle cx="538" cy="157" r="4" />
        </g>
      </g>
    </g>
  );
}

function Portrait({
  person,
  agent = false,
}: {
  person: Departure['agent'];
  agent?: boolean;
}) {
  const { directory } = usePlayers();
  const member = directory.resolve(person.id, person.name);
  const name = cleanText(person.name);
  const width = agent ? 236 : 118;
  return (
    <foreignObject
      className={agent ? 'ex-agent' : 'ex-cargo'}
      x={-width / 2}
      y={agent ? -28 : 21}
      width={width}
      height={agent ? 160 : 110}
    >
      <PlayerRef member={member} size={agent ? 80 : 50} className="ex-ref">
        <bdi
          className={name.length > (agent ? 22 : 10) ? 'ex-long' : undefined}
        >
          {name}
        </bdi>
      </PlayerRef>
    </foreignObject>
  );
}

function Case({ captured }: { captured: Departure['captured'] }) {
  const width = 16 + captured.length * 120;
  return (
    <g transform="translate(209 115)">
      <g className="ex-case">
        <path
          d="M-22 16V4Q-22-1-17-1H17Q22-1 22 4V16"
          fill="none"
          stroke="#0a101a"
          strokeWidth="8"
        />
        <path
          d="M-21 8V3Q-21-2-16-2H16Q21-2 21 3V8"
          fill="none"
          stroke="#dab16e"
          strokeWidth="2"
        />
        <g
          transform={
            'scale(' +
            Math.min(1, 256 / width) +
            ') translate(' +
            -width / 2 +
            ' 0)'
          }
        >
          <rect
            y="12"
            width={width}
            height="125"
            rx="8"
            fill="#09121c"
            stroke="#08121a"
            strokeWidth="5"
          />
          <rect
            x="2"
            y="14"
            width={width - 4}
            height="120"
            rx="6"
            fill="url(#ex-paint)"
            stroke="#e5b36d"
            strokeWidth="2.5"
          />
          <rect
            x="8"
            y="23"
            width={width - 16}
            height="105"
            rx="4"
            fill="#12202b"
            stroke="#070f16"
            strokeWidth="4"
          />
          {[0, 1].map((side) => (
            <g
              key={side}
              transform={
                side ? 'translate(' + width + ' 0) scale(-1 1)' : undefined
              }
            >
              <path
                fill="#e7b670"
                d="M-2 28V15l5-5h16v7H6v11Zm0 93h8v9h9v9H3l-5-6Zm30-111h15v11H28Z"
              />
              <path
                fill="#705137"
                d="M30 11h11v3H30zM0 17h3v3H0Zm0 113h3v3H0Z"
              />
            </g>
          ))}
          {captured.map((person, i) => (
            <g
              key={person.id}
              transform={'translate(' + (68 + i * 120) + ' 0)'}
            >
              {i > 0 && (
                <path d="M-60 26v100" stroke="#69573c" strokeWidth="2" />
              )}
              <Portrait person={person} />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
}

function Agent({ report }: { report: Departure }) {
  return (
    <g className="ex-suit">
      <g aria-hidden="true">
        <g className="ex-leg">
          <path
            d="M33 146 9 163-9 195l-35 11-9 7 4 10 23-2 28-5 32-27 45-24Z"
            fill="#0b1621"
          />
          <path
            d="M35 151 6 178-8 198l-25 6 15 2 16-2 25-25 25-6Z"
            fill="#314452"
          />
          <path
            d="m-39 201-19 2-10 24 3 6 12-3 10-10 9 1 7-18Z"
            fill="#060e15"
          />
        </g>
        <path
          d="m36 144 39-3-3 50-19 40 6 16 14 6 1 7-37-1-4-15 1-23 6-31Z"
          fill="#101b26"
        />
        <path
          d="m49 167-1 43-10 27 1 9-6-5 2-24 3-28-2-31Zm24-6-4 28-16 38-10-2 15-36-2-17Z"
          fill="#263a49"
        />
        <path d="m32 238 24 2 3 7 14 5 5 9-17 3-14-5-12 1Z" fill="#050c14" />
        <path d="m41 65-25-37L9 6l-15 2 2 36 29 52 19-8Z" fill="#132431" />
        <path d="M-6 10h4l2 31 24 33-2 13-27-41Z" fill="#52606b" />
        <path d="M-8 7 9 4l2 8-18 4Z" fill="#fff2d5" />
        <path d="m-10 4-1-10 6-4 12 1 4 8-3 8-13 2Z" fill="#be7551" />
        <path
          d="m-12-4 2-5 12-2L9-8l3 7-5 4-2-7-1 6-4 1-2-7v6l-5-1-1-6v5l-4-1Z"
          fill="#f6b87c"
        />
        <path
          d="M83 59q16-2 24 4l40 24 51 17-4 20-55-11-49-16Z"
          fill="#0b1521"
        />
        <path d="m93 59 15 2 40 24 48 18-1 5-48-16-12 3 4-6Z" fill="#314655" />
        <path d="m195 103 8 3-4 18-8-1Z" fill="#fff2d5" />
        <path
          d="M25 60 8 112l-38 31 53 7-17 26 42-12 3-10 8 12 51-4-16-36 12-46-5-19-40-12Z"
          fill="#122331"
        />
        <path
          d="M26 68 21 119l-42 22 46-7 5-16 11 8-4 32 9-6 18-68 15 39-10 41 36-6-17-29 15-54-44-11Z"
          fill="#08131f"
        />
        <path d="m35 58 25 19 26-18-25 74Z" fill="#ffebc2" />
        <path
          d="m31 65-13 34 16-3-6 10 33 29-23-65Zm53-6 14 26-10 3 4 8-31 39Z"
          fill="#304452"
        />
        <g className="ex-tie">
          <path
            d="m55 79 13-1-4 10-14 18-56 5-27-6 21-10 60 4 9-12Z"
            fill="#b73524"
          />
          <path d="m-33 105 23-9 49 6-46-2Z" fill="#fa7747" />
        </g>
        <path d="m83 111 12-3v4Z" fill="#ffdeb1" />
        <circle cx="58" cy="140" r="2" fill="#daab6c" />
        <circle cx="56" cy="150" r="2" fill="#daab6c" />
      </g>
      <g transform="translate(62 0)">
        <Portrait person={report.agent} agent />
      </g>
      {report.captured.length > 0 && <Case captured={report.captured} />}
      <path
        d="m199 121 1-15 12-1 9 5 1 7-4 4-2-7-1 7-4 1-1-8-1 8-4-1-1-7-1 7Z"
        fill="#efad78"
      />
    </g>
  );
}

// 每节从上一个横档末端摆动，手和所在的横档共享同一坐标。
function Ladder({ report, index = 0 }: { report: Departure; index?: number }) {
  return (
    <g className="ex-link" style={{ animationDelay: index * 0.14 - 3 + 's' }}>
      <path d="M-23-1v28M23-1v28" stroke="#181e21" strokeWidth="4" />
      <path d="M-21 0v26M25 0v26" stroke="#966139" strokeWidth="1.5" />
      <g transform="translate(0 26)">
        <path
          stroke="#131d24"
          strokeLinecap="round"
          strokeWidth="6"
          d="M-26 0h52"
        />
        <path stroke="#8f8371" strokeWidth="1.5" d="M-20-1h40" />
        <path fill="#121920" d="M-26-5h6V5h-6zm46 0h6V5h-6Z" />
        {index < 12 && <Ladder report={report} index={index + 1} />}
        {index === 2 && (
          <g transform="translate(12 0) rotate(-7)">
            <Agent report={report} />
          </g>
        )}
      </g>
    </g>
  );
}

export function DepartureScene({
  id,
  report,
  heading,
}: {
  id: string;
  report: Departure;
  heading: string;
}) {
  return (
    <header className="departure">
      <div className="ex-poster">
        <svg
          className="ex-sky"
          viewBox="0 0 840 506"
          preserveAspectRatio="xMaxYMid slice"
          role="group"
          aria-label="直升机接走撤离人员和收容物"
        >
          <Village />
          <g className="ex-flight">
            <g className="ex-move">
              <g className="ex-hover">
                <Helicopter />
                <g transform="translate(414 143) rotate(7)">
                  <Ladder report={report} />
                </g>
              </g>
            </g>
          </g>
        </svg>
        <div className="ex-credit">
          <div>第 {report.day} 天</div>
          <h2 id={id}>{heading}</h2>
        </div>
      </div>
    </header>
  );
}
