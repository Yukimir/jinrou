import {
  Ban,
  Check,
  Flame,
  Gem,
  Heart,
  RotateCw,
  Swords,
  X,
} from 'lucide-react';
import type { Effect } from './reports';
import { villageScenes } from './village-scenes';

// Draw the skyline in layers so the sun rises behind the ridge and the
// foreground houses remain still. All motion is decorative and finite.
function Village() {
  return (
    <svg viewBox="0 0 460 144" className="settlement-village" aria-hidden>
      <g className="rising-sun" fill="#ffe4a1">
        {[100, 80, 62].map((r) => (
          <circle key={r} cx="313" cy="77" r={r} opacity=".12" />
        ))}
        <circle cx="313" cy="77" r="49" fill="#fff4bd" />
        <path
          d="M313 15v-13m26 21 8-17m13 33 18-13m-90-3-7-17m-13 33-20-13m119 37 26-5m-134 6-26-2"
          stroke="#fff2bf"
          strokeWidth="1.5"
        />
      </g>
      <path
        className="dawn-cloud"
        fill="#fff3ca"
        opacity=".7"
        d="m134 36 69-2 12-4 22 3 35 2-47 2zm201 14 39-4 17-5 23 6 46 2zm-115 8 49-2 23 3-37 2z"
      />
      <path
        fill="#ba777c"
        d="m15 115 122-48 43 12 41-18 24 15 25-7 52 25 54-27 19 8 46-29 19 12v88H15z"
      />
      <path
        fill="#764f70"
        d="m20 93 120-6 42-7 52 19 11-1 63 16 54-28 17 4 81-26v84H20z"
      />
      <g fill="#483958">
        <path d="m108 105 80 2 83 18 90-14 99-27v64H108z" />
        {Array.from({ length: 25 }, (_, i) => (
          <path
            key={i}
            transform={
              'translate(' +
              (121 + 14 * i) +
              ' ' +
              (103 + 19 * Math.sin((i - 4) / 5)) +
              ') scale(' +
              (0.45 + (i % 3) * 0.11) +
              ')'
            }
            d="M0-32 8-13 5-14 12 0H-12l7-14-4 1Z"
          />
        ))}
      </g>
      <g fill="#202642">
        <path d="M8 103q96-24 162 2t158 20l132-30v49H8z" />
        <path d="M215 128V92h-4l12-40 12 40h-4v21l16-18 27 21h-6v18zm94 4v-17h-4l18-15 19 15h-4v20zm35-6v-20h-5l13-11V82h6v9l7-6 24 20h-4v24z" />
        <path d="M223 43v17m-5-11h10" stroke="#202642" strokeWidth="2" />
        {[116, 161, 185, 279, 296, 396, 417, 445].map((x, i) => (
          <path
            key={x}
            transform={
              'translate(' +
              x +
              ' ' +
              (i > 4 ? 110 : 133) +
              ') scale(' +
              (i % 3 === 1 ? 1.4 : 0.8) +
              ')'
            }
            d="M0-55 9-32 5-34 14-16 8-18 18 2H-18l10-20-6 2 9-18-5 2z"
          />
        ))}
      </g>
      <path
        fill="#ffd98c"
        d="M220 99q3-7 6 0v6h-6zm22 15h4v7h-4zm9 0h4v7h-4zm69 1h5v7h-5zm37-10h5v7h-5zm11 0h5v7h-5z"
      />
      <path
        className="dawn-birds"
        d="M231 33q9 0 14 6 4-7 15-9m-5 18q6 1 9 5 2-5 9-6m-64-23q5 0 8 4 2-5 9-6"
        stroke="#4e3e5b"
        fill="none"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Scales({ effect }: { effect: Effect }) {
  return (
    <>
      <path
        fill="var(--metal)"
        d="M45 119v-5l16-5 8-77h6l8 77 16 5v5zM72 12l6 13-6 8-6-8z"
      />
      <g className="scale-arm">
        <path
          d="M21 49c18 2 34-15 51-15s33 17 51 15"
          stroke="var(--metal)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
        {[29, 115].map((x) => (
          <g key={x} transform={'translate(' + x + ' 50)'}>
            <path
              d="M-22 36 0 0l22 36Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path d="M-24 35h48q-7 14-24 14t-24-14" fill="var(--metal)" />
          </g>
        ))}
      </g>
      <circle cx="72" cy="36" r="8" fill="currentColor" />
      {effect !== 'punish' && (
        <g className="scale-sign">
          <circle
            cx="72"
            cy="88"
            r="21"
            fill="var(--shade)"
            stroke="currentColor"
            strokeWidth="2"
          />
          {effect === 'runoff' ? (
            <Swords x={59} y={75} size={26} />
          ) : effect === 'revote' ? (
            <RotateCw x={59} y={75} size={26} />
          ) : (
            <Ban x={59} y={75} size={26} />
          )}
        </g>
      )}
    </>
  );
}

function Reticle({ shot }: { shot: boolean }) {
  return (
    <>
      <g className="crosshairs" fill="none" stroke="currentColor">
        <circle cx="72" cy="72" r="47" strokeWidth="3" />
        <circle cx="72" cy="72" r="37" opacity=".65" />
        <path d="M72 8v42m0 44v42M8 72h42m44 0h42" strokeWidth="3" />
        <path d="M41 41l7 7m48 48 7 7m0-62-7 7m-48 48-7 7" strokeWidth="2" />
        <circle cx="72" cy="72" r="9" fill="currentColor" stroke="none" />
      </g>
      {shot && (
        <g className="impact">
          <circle
            className="shock-wave"
            cx="72"
            cy="72"
            r="39"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
          />
          <path
            fill="#fff1c0"
            d="m75 60 32-34-19 37 35-6-31 16 19 12-33-3-20 41 5-38-45 13 37-26-22-21 30 10 5-32z"
          />
          <circle cx="72" cy="72" r="12" fill="var(--shade)" />
        </g>
      )}
    </>
  );
}

function Blade() {
  return (
    <>
      <g className="blade">
        <path fill="#fff1d8" d="m17 129 12-28 66-66 16 16-66 66z" />
        <path fill="var(--metal)" d="m17 129 86-86 8 8-66 66z" />
        <path d="m102 44 23-23" stroke="var(--shade)" strokeWidth="11" />
        <path
          fill="#ffce76"
          d="m74 18 12 2 18 18 18-20 1-8 12 3 3 12-8 1-21 18 18 18 2 12-14-4-37-37z"
        />
        <path fill="var(--metal)" d="m90 47 9-13 13 12-14 9z" />
      </g>
      <path
        className="blade-trail"
        d="M139 4Q102 85 2 139 91 71 139 4"
        fill="#fff7cc"
      />
    </>
  );
}

function Poison() {
  return (
    <>
      <g className="poison-eyes" fill="currentColor">
        <path d="M6 37q21-7 40 15Q21 59 6 37m132 0q-21-7-40 15 25 7 40-15" />
        <path d="m25 39 3 14 3-14zm88 0 3 14 3-14z" fill="var(--shade)" />
      </g>
      <g className="vial">
        <path
          d="M59 41h26v20c0 6 22 23 22 38a35 29 0 0 1-70 0c0-15 22-32 22-38Z"
          fill="var(--shade)"
          stroke="var(--metal)"
          strokeWidth="4"
        />
        <path d="M44 93q13-8 29-2t27-1c12 39-65 45-56 3" fill="currentColor" />
        <rect x="53" y="36" width="38" height="10" rx="4" fill="var(--metal)" />
        <g fill="currentColor" className="toxin">
          <circle cx="76" cy="17" r="7" />
          <circle cx="59" cy="24" r="3" />
          <circle cx="69" cy="71" r="6" />
          <circle cx="80" cy="81" r="3" />
        </g>
        <path
          d="M55 87 65 72"
          stroke="#fff"
          opacity=".72"
          strokeLinecap="round"
          strokeWidth="4"
        />
      </g>
    </>
  );
}

function Protection({ effect }: { effect: Effect }) {
  if (effect === 'prince')
    return (
      <g className="crown">
        <path
          fill="var(--metal)"
          d="m17 41 29 23 26-40 26 40 29-23-13 58H30zm14 64h82v10H31z"
        />
        <path fill="var(--shade)" d="m60 75 12-16 12 16-12 16z" />
        <circle cx="17" cy="41" r="6" fill="currentColor" />
        <circle cx="127" cy="41" r="6" fill="currentColor" />
        <circle cx="72" cy="23" r="7" fill="currentColor" />
      </g>
    );
  if (effect === 'absent')
    return (
      <g>
        <path
          d="M32 63v52h79V62L72 30Z"
          stroke="currentColor"
          strokeWidth="4"
          fill="var(--shade)"
        />
        <path
          d="M19 70 72 21l53 49M19 118h106m-26-76V24"
          stroke="var(--metal)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M51 62h42v37H51z" fill="#ffdf93" />
        <path
          className="shutters"
          d="M50 61h20v40H50zm24 0h20v40H74z"
          fill="var(--metal)"
        />
      </g>
    );
  const Mark =
    effect === 'sacrifice'
      ? Heart
      : effect === 'holy'
        ? Check
        : effect === 'resist'
          ? Gem
          : X;
  return (
    <g className="ward">
      <path
        d="M72 15q-18 15-48 15 0 74 48 99 48-25 48-99-30 0-48-15Z"
        fill="var(--shade)"
        stroke="var(--metal)"
        strokeWidth="6"
      />
      <path
        d="M72 27q-11 10-37 12 0 55 37 78Z"
        fill="currentColor"
        opacity=".2"
      />
      <Mark size={56} x={44} y={41} strokeWidth={2.5} />
      <circle
        className="shock-wave"
        cx="72"
        cy="72"
        r="50"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </g>
  );
}

export function Emblem({ effect }: { effect: Effect }) {
  return (
    <svg className="settlement-emblem" viewBox="0 0 144 144" aria-hidden>
      {effect === 'aim' || effect === 'shot' ? (
        <Reticle shot={effect === 'shot'} />
      ) : effect === 'dictator' ? (
        <Blade />
      ) : effect === 'poison' ? (
        <Poison />
      ) : effect === 'death' ? (
        <g className="memorial">
          <Flame size={63} x={40} y={5} fill="var(--metal)" />
          <path d="M51 67h42v51H51zm-11 52h64v7H40z" fill="var(--metal)" />
          <path d="M69 67h24v51H69z" fill="var(--shade)" opacity=".4" />
        </g>
      ) : ['punish', 'none', 'limit', 'runoff', 'revote', 'novote'].includes(
          effect,
        ) ? (
        <Scales effect={effect} />
      ) : (
        <Protection effect={effect} />
      )}
    </svg>
  );
}

export function Scene({ effect }: { effect: Effect }) {
  const Artwork = villageScenes[effect];
  if (Artwork)
    return (
      <div className="settlement-scene village-scene" aria-hidden>
        <svg viewBox="0 0 336 176" preserveAspectRatio="xMaxYMid meet">
          <Artwork />
        </svg>
      </div>
    );
  return (
    <div className="settlement-scene" aria-hidden>
      {effect === 'dawn' ? (
        <Village />
      ) : (
        <div className="settlement-seal">
          <div className="seal-rings" />
          <Emblem effect={effect} />
        </div>
      )}
      <div className="settlement-sparks">
        {[12, 34, 8, 71, 40, 88, 13, 69, 24, 53, 8, 67, 29, 81, 46].map(
          (y, i) => (
            <i
              key={i}
              style={{
                top: y + '%',
                right: i * 5 + 2 + '%',
                animationDelay: (i % 6) * 0.1 + 's',
              }}
            />
          ),
        )}
      </div>
    </div>
  );
}
