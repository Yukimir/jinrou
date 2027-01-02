import { Birds, Hills, Moon, Motes } from './landscape';

export function Scarecrow() {
  return (
    <>
      <Moon r={147} rays />
      <Hills />
      <Birds x={513} y={160} count={4} reverse />
      <g transform="translate(695 184)">
        <path
          fill="var(--end-night)"
          d="M-10 233V37h20v196ZM-175 33l339 22-3 10-336-16Z"
        />
        <g className="end-rag">
          <path
            fill="var(--end-mid)"
            d="m-119 16 86 13 39-24 44 28 82 3-8 52-66-19 28 94-40-30 12 31-34-13-18 34-21-27-42 18 9-28-31 11 34-92-95-3Z"
          />
          <path
            fill="var(--end-fire)"
            d="M-39 22q46 42 84 4Q26 57 0 56l-22 58-2-55Zm66 21q75-61 119-11l-54-8 23 13Z"
          />
          <path
            d="M-44-20q2-43 52-41 54 0 49 48l-14 39-34 12-38-13Z"
            stroke="var(--end-night)"
            strokeWidth="5"
            fill="#faac55"
          />
          <path
            fill="var(--end-night)"
            d="m-111-63 70-11 21-54 88 16 8 57 42 29L78-30-58-44Z"
          />
          <path fill="var(--end-fire)" d="m-39-79 113 16 3 10-121-15Z" />
          <g stroke="var(--end-night)" strokeWidth="5" fill="none">
            <path d="m-24-24 15 15m-14 0 14-15m-11 31q23 19 51-1M-9 6l-4 13M5 11v12m16-14 4 10" />
            <circle cx="29" cy="-12" r="8" />
          </g>
        </g>
      </g>
      <g className="end-near" fill="var(--end-night)">
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            transform={`translate(${460 + i * 22} 450) scale(${0.56 + ((i * 5) % 9) * 0.068})`}
            d="M0 0q14-79-20-174l30 83q-7-87 18-123-11 55 3 101l11-18L24 0Z"
          />
        ))}
      </g>
      <Motes />
    </>
  );
}

export function WindowSeat() {
  return (
    <>
      <Moon r={83} y={144} x={722} />
      <Hills high />
      <g fill="var(--end-night)">
        <path fillRule="evenodd" d="M0 0H960V460H0ZM514 37h344v267H514Z" />
        <path d="M668 29h15v288h-15ZM502 165h373v13H502Z" />
        <path d="M457 0H625q-16 115-91 181l24 126H431Zm527 0H766q6 92 71 165l-17 141h152Z" />
        <path
          fill="var(--end-mid)"
          d="M560 12q-3 95-40 136 16-46 19-136ZM823 0q1 88 44 146L851 9Z"
        />
        <path fill="var(--end-light)" d="M432 303H960l-3 3H432Z" />
        <path d="M543 304q43-35 65-36-8-50 72-44 49 2 61 58l-43 26Z" />
        <path d="m587 289-8-42 24 8 17-6 20-15-2 37q25 29-17 35Z" />
        <path
          fill="var(--end-fire)"
          d="M587 278q4 6 10 1-6 12-10-1m21-2q6 5 13-1-6 12-13 1Z"
        />
        <path
          d="M725 270q68 41-39 41t-83-17"
          stroke="var(--end-mid)"
          fill="none"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path d="M765 251h47l-4 51h-36Z" />
        <circle
          cx="814"
          cy="269"
          r="13"
          fill="none"
          stroke="var(--end-night)"
          strokeWidth="7"
        />
        <path
          className="end-steam"
          d="M790 244q16-18 0-33t4-29"
          stroke="#ffedda"
          fill="none"
          strokeWidth="5"
        />
        <g
          className="end-doze"
          stroke="var(--end-light)"
          strokeWidth="4"
          fill="none"
        >
          <path d="M608 224h14l-13 12h14m10-39h18l-18 14h18m9-47h24l-25 21h26" />
        </g>
      </g>
    </>
  );
}
