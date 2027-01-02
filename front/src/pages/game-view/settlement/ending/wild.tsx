import { Birds, Hills, Moon, Motes } from './landscape';

function Wolf() {
  return (
    <g fill="var(--end-night)">
      <path
        className="end-tail"
        d="M772 224c52-18 73 25 85 53l8 20 5-8 8 15 10-5q-7 25-38 13l7 11c-52-15-29-63-85-70Z"
      />
      <path d="m683 245-19 34-12 33-12 5-1 7 27-2 22-46 21-18 54 9 14 19-18 29-11 2-4 9 24-1 26-35-2-42Z" />
      <g className="end-howl">
        <path d="m692 271-33-25 5 10q-27-18-28-41l-5 7-5-38q-7-17-17-20l-19-17q-1-6 6-5l27 13-29-28 1-10 6-2 32 22 22 1 32-16-10 21 22-7-14 20c18 9 31 31 53 37l-12 1 19 11-39 46Z" />
        <path
          fill="var(--end-mid)"
          d="m694 143-26 6 13 5-16 9 43 26-9-1 22 14-29-9 22 33-22-10-4 23-17-29-12 7 14-18-8-3 18-12-27-4 20-8-34-2 15-10-25-18 22 3 21-14-5 12Z"
        />
        <path
          fill="var(--end-light)"
          d="m626 151 14 2-4 4-6-1zm-5-8-5-6-8-4 6 9 3-4zm28 37-12 7 1 24 9-10-4 20 14 12-20-7-9-43-17-18 19 10Z"
        />
      </g>
      <path d="M661 232q34-32 57-33l32 7 42 4 22 17 3 21-8 14 10 22-5 30 4 4-1 9-24-1 2-8 8-4-1-24-25-16-16-22q-22 1-39 10l-20 8-5 22-2 25 3 10-29-2 2-8 11-4-1-31-3-20Z" />
      <path
        fill="var(--end-mid)"
        d="m704 203 51 9 36 3 19 15-15-5 8 15-21-18-23 6 13-8-37 4 8-8-25 3Z"
      />
      <path
        fill="var(--end-fire)"
        d="m763 253 15 18 24 17 4 24 1-26-20-18-16-24Z"
      />
    </g>
  );
}

export function WolfMoon({ lone = false }) {
  return (
    <>
      <Moon x={674} y={170} r={131} />
      <Hills />
      {!lone && (
        <g opacity=".8">
          <g transform="translate(12 122) scale(.78)">
            <Wolf />
          </g>
          <g transform="translate(350 129) scale(.73)">
            <Wolf />
          </g>
        </g>
      )}
      <g className="end-near">
        <Wolf />
        <path
          fill="var(--end-night)"
          d="M0 355l382-13 85 22 112-17 43-32 22 5 70-5 70 3 39-4 53 30 99 12v118H0Z"
        />
        <path
          fill="var(--end-mid)"
          opacity=".86"
          d="m622 315 22 5 26-2-14 8-38 3-42 27-30 5zm215 8-73-2 48 14 47 6 41 37Z"
        />
        <path fill="var(--end-fire)" d="m575 347 47-32 13 2-23 8-7 9Z" />
        <use
          href="#end-pine"
          transform="translate(949 359) scale(2)"
          fill="var(--end-night)"
        />
      </g>
      {lone ? (
        <Motes snow />
      ) : (
        <>
          <Motes />
          <g className="end-claws" fill="var(--end-light)">
            {[0, 32, 64].map((dx) => (
              <path
                key={dx}
                transform={`translate(${dx} 0)`}
                d="M829 0Q710 211 479 431q207-179 350-431Z"
              />
            ))}
          </g>
        </>
      )}
    </>
  );
}

export function Fox() {
  return (
    <>
      <Moon r={123} rays />
      <Hills />
      <g fill="var(--end-night)">
        <path d="M418 389 449 139h31l-10 256zm537 0-30-250h-31l9 256Z" />
        <path d="M386 72q295 72 602 0l-31 35q-278 50-539 0Zm11 84q322 26 583 0l-5 17-570 1Z" />
      </g>
      <g transform="translate(691 283)">
        {Array.from({ length: 9 }, (_, i) => (
          <g
            key={i}
            transform={`rotate(${(i - 4) * 26}) scale(${i % 2 ? -1 : 1} ${1 - Math.abs(4 - i) * 0.051})`}
          >
            <g
              className="end-plume"
              style={{ animationDelay: Math.abs(i - 4) * 0.095 + 's' }}
            >
              <path
                fill="url(#end-stone)"
                stroke="var(--end-light)"
                strokeWidth="1.7"
                d="M0 34C-67-24-39-87-4-137 28-184-30-211-15-249 5-209 63-197 47-133 32-74-3-88 0 34Z"
              />
              <path
                fill="url(#end-disk)"
                d="m-15-249q14 27 43 50 33 30 11 88l-3-29-22 29 4-21-31 28c45-66-22-99-2-145Z"
              />
              <path
                fill="var(--end-fire)"
                d="M-19-37Q-34-88 18-133-20-89-19-37"
              />
            </g>
          </g>
        ))}
        <g className="end-mask" transform="translate(0 -47)">
          <path
            fill="var(--end-night)"
            stroke="var(--end-light)"
            strokeWidth="3"
            d="M-82-107Q-32-83-21-60h42q17-27 61-47l-13 95q-3 53-69 100-65-42-69-100Z"
          />
          <path
            fill="#fff2ce"
            d="M-76-98Q-47-79-24-52q22-7 48 0l52-46-13 86Q57 24 35 49L0 79l-35-30q-22-24-28-61Z"
          />
          {[-1, 1].map((k) => (
            <g key={k} transform={`scale(${k} 1)`}>
              <path
                fill="#cb382b"
                d="M31-46 70-86 56-30 53-60ZM14 24Q18-14 47-8l13-17C57 7 27-8 14 24Zm12 22 25-25-10 23-14 9ZM0-47l22 22L0-12l11-14Z"
              />
              <path fill="#381334" d="M11 27Q23-4 45 1l9-6Q47 16 11 27Z" />
              <path fill="#ffa82c" d="M20 19 38 8Q39 15 20 19Z" />
              <path
                fill="none"
                stroke="#ce4522"
                strokeWidth="3"
                d="M26 30Q48 24 57 7"
              />
            </g>
          ))}
          <path fill="var(--end-night)" d="M-9 50Q0 46 9 50L0 59Z" />
          <path
            d="M-15 61Q0 68 15 61"
            stroke="#832019"
            fill="none"
            strokeWidth="2"
          />
          <use href="#end-star" y="-20" fill="#e14921" />
        </g>
      </g>
      <Motes />
    </>
  );
}

export function Raven() {
  return (
    <>
      <Moon y={176} r={142} />
      <Hills high />
      <Birds x={774} y={134} count={9} />
      <Birds x={590} y={128} count={8} reverse />
      <g fill="var(--end-night)">
        <path d="m540 462 102-94-39-74-53-27-34-55 46 49 56 20 41 54 66-43 36 3 61-38 54-7-55 19-32 38 107-11 43-40-35 55-90 28-91-13-56 136Z" />
        <g className="end-raven">
          <path d="M826 279q-65-54-79-109-13-45-44-51-48-17-58 24-35 6-56 28 24-10 52 0l8 23-7-1 11 31 13 10 4 18 29 14 3 22-22 7 13 4 17-5 3-27 12-2 8 25-16 4 28 3-8-32 77 32-8-12 27 5Z" />
          <path
            className="end-raven-wing"
            d="M706 197Q752 151 779 118T879 19l-33 62 50-41-36 69 27-19-60 76 25-7-80 53Z"
          />
          <path
            fill="var(--end-mid)"
            d="m717 202 113-112-68 83 41-31-54 53 34-8-35 28Z"
          />
          <path
            fill="var(--end-fire)"
            d="m673 136 36 12 33 47-19-11-31-34-30-8Z"
          />
          <circle cx="668" cy="149" r="5" fill="var(--end-light)" />
          <path fill="var(--end-mid)" d="m606 163 44-17-9 18-15-5Z" />
        </g>
      </g>
      <Motes petals />
    </>
  );
}
