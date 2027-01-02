import type { ReactNode } from 'react';
import { cleanText } from '../players/directory';
import { PlayerRef, usePlayers } from '../players/focus';
import './blood-wolf.css';

function Sky() {
  return (
    <>
      <defs>
        <radialGradient id="bw-sky" cx="74%" cy="40%" r="72%">
          <stop stopColor="#ffd796" />
          <stop offset=".22" stopColor="#ff5654" />
          <stop offset=".47" stopColor="#be0c2e" />
          <stop offset=".74" stopColor="#54071f" />
          <stop offset="1" stopColor="#160717" />
        </radialGradient>
        <linearGradient id="bw-day" x2="0" y2="1">
          <stop stopColor="#6c90ae" />
          <stop offset="1" stopColor="#ffdb9b" />
        </linearGradient>
        <linearGradient id="bw-moon" x1=".2" y1="0" x2=".8" y2="1">
          <stop stopColor="#fff4c6" />
          <stop offset=".48" stopColor="#ffb278" />
          <stop offset=".88" stopColor="#ff5849" />
          <stop offset="1" stopColor="#df1f3f" />
        </linearGradient>
        <radialGradient id="bw-aura">
          <stop stopColor="#fff8c3" />
          <stop offset=".43" stopColor="#ffb25a" stopOpacity=".7" />
          <stop offset=".72" stopColor="#ff361e" stopOpacity=".36" />
          <stop offset="1" stopColor="#fc0020" stopOpacity="0" />
        </radialGradient>
        <filter id="bw-dust" colorInterpolationFilters="sRGB">
          <feTurbulence
            baseFrequency=".017 .026"
            numOctaves="5"
            type="fractalNoise"
            seed="36"
          />
          <feColorMatrix values="0 0 0 0 .63  0 0 0 0 .01  0 0 0 0 .13  1.3 1 .2 0 -1.08" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <path fill="url(#bw-sky)" d="M0 0H900V460H0Z" />
      <circle cx="660" cy="167" r="269" fill="url(#bw-aura)" />
      <g className="bw-moon">
        <g stroke="#ffcb8c" fill="none">
          <circle
            cx="660"
            cy="167"
            r="153"
            opacity=".4"
            strokeDasharray="311 23 178 254 40 7 160"
          />
          <circle cx="660" cy="167" r="143" opacity=".42" />
        </g>
        <circle
          cx="660"
          cy="167"
          r="136"
          fill="url(#bw-moon)"
          stroke="#fff3bc"
          strokeWidth="2"
        />
        <circle
          cx="660"
          cy="167"
          r="136"
          filter="url(#bw-dust)"
          opacity=".75"
        />
      </g>
      <g className="bw-day">
        <path fill="url(#bw-day)" d="M0 0H900V460H0Z" />
        <circle cx="660" cy="194" r="83" fill="#fff6cd" />
      </g>
    </>
  );
}

function HowlingWolf() {
  return (
    <g className="bw-wolf">
      <defs>
        <linearGradient id="bw-mane" x1=".62" y1=".34" x2=".48" y2=".95">
          <stop stopColor="#110719" />
          <stop offset=".55" stopColor="#29071e" />
          <stop offset="1" stopColor="#a4002a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bw-fur" x1="0" y1="1" x2=".73" y2=".15">
          <stop stopColor="#b7072b" stopOpacity="0" />
          <stop offset=".58" stopColor="#85001e" />
          <stop offset="1" stopColor="#530921" />
        </linearGradient>
        <linearGradient id="bw-light" x2=".23" y2="1">
          <stop stopColor="#ffb063" />
          <stop offset=".45" stopColor="#ed1636" />
          <stop offset="1" stopColor="#aa0a26" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Far ear, muzzle, open jaws and the mass of the neck. */}
      <path
        fill="url(#bw-mane)"
        d="M571 171Q552 127 502 108Q541 107 580 130L572 122Q601 137 625 127L617 132L638 125L635 129Q654 130 675 108Q690 94 707 65Q716 62 721 53Q727 49 737 55L750 68Q753 79 748 88Q751 93 747 98L738 106L730 110L725 119Q720 128 705 133L693 143Q685 152 687 161Q704 161 722 151Q746 140 760 130Q767 126 773 135Q778 146 769 157C751 180 725 192 706 208Q689 221 687 244L698 237Q694 252 697 264Q725 294 738 292L727 296Q750 320 782 325L764 328Q800 353 824 352Q744 432 595 432L323 383Q395 358 442 302L412 311Q464 276 470 255L449 267Q474 246 490 222L476 225Q505 205 520 176Z"
      />
      <path
        fill="#18081a"
        d="M562 205Q495 201 444 151Q493 136 554 151L539 143Q568 148 597 170L567 166Z"
      />
      {/* Ridges break into individual strands downwind. */}
      <path fill="#150619" d="M544 163L591 166L565 217L523 220Z" />
      <g fill="url(#bw-mane)">
        <path d="M556 191Q477 198 405 165Q447 192 485 195Q406 206 350 188Q392 222 479 217Q412 230 383 264Q410 247 466 246L437 257Q490 256 529 229Z" />
        <path d="M531 215Q461 277 395 285Q353 291 334 314Q384 290 419 297L397 306Q428 306 453 292Q444 314 367 355Q483 339 554 253Z" />
        <path d="M452 204Q363 203 338 167Q354 193 376 202Q310 189 285 155Q312 199 404 214Z" />
      </g>
      <g fill="url(#bw-fur)">
        <path d="M450 153Q503 143 557 161L528 157L564 180L552 178L562 192L536 178L538 184Q486 176 450 153Z" />
        <path d="M506 110Q545 115 572 138L562 136L566 151Z" />
        <path d="M566 196Q525 213 463 209L496 219Q420 218 409 237Q431 228 483 234L466 238Q510 240 560 212L539 228L583 199L570 204L595 185Z" />
        <path d="M679 179Q632 181 599 207L615 190Q589 210 565 220L574 219Q538 246 516 248Q556 228 567 216Q487 262 427 268Q438 266 460 251Q423 272 392 276Q458 279 491 267Q463 282 434 285Q516 291 573 256Q529 294 495 307Q567 296 608 244L598 263Q629 219 679 179Z" />
        <path d="M681 215Q643 252 655 303L644 280Q633 310 606 330Q645 319 654 306L665 332Q654 290 681 215Z" />
        <path d="M689 250Q697 280 723 307Q691 291 684 275L693 306Q672 283 689 250Z" />
      </g>
      <g fill="url(#bw-light)">
        <path d="M447 151Q499 138 555 157L534 154Q491 144 467 152L499 163Z" />
        <path d="M498 109Q532 102 571 127Q525 105 498 109Z" />
        <path d="M606 139L634 131L625 137Q663 133 704 71L689 98L698 92Q680 112 660 126L669 123Q639 138 630 139L644 127Z" />
        <path d="M746 84Q731 106 693 132L704 122L684 132Q693 124 696 117L680 125L704 104L705 111L722 97L717 105Z" />
        <path d="M761 150Q753 177 691 212L689 226L680 213L677 224Q665 223 645 262Q654 228 681 204L652 218Q701 183 713 187L707 194Z" />
        <path d="M600 223Q531 296 440 305Q515 304 541 286L516 306Q558 289 600 223ZM541 312Q482 371 366 367Q490 381 561 320L549 335Q569 318 583 278Z" />
      </g>
      {/* Reflected light at the nose, fangs, and tongue. */}
      <path
        fill="#5a1024"
        d="M710 67L722 55Q737 53 745 70Q733 65 727 69Q720 78 712 79L720 65Z"
      />
      <path fill="#ff996f" d="M717 61Q729 44 743 64Q730 54 717 61Z" />
      <path
        fill="#1d0717"
        d="M745 96Q748 106 757 112Q747 110 739 105L739 111L733 110L733 116L725 113ZM723 119L725 125L717 125L715 130L709 130L705 133ZM749 141L751 128L757 134L762 128L766 135ZM729 149L729 142L735 144L738 139L744 145Z"
      />
      <path fill="#aa0926" d="M689 161Q716 140 730 145Q706 159 689 161Z" />
      <path fill="#ea2040" d="M686 161Q698 148 730 145Q708 143 686 161Z" />
      <path
        fill="#fd493c"
        d="M611 178L600 176L629 155L642 139L639 151L655 148L631 162L634 167L618 164Z"
      />
      <path
        fill="#e85150"
        d="M479 193Q530 206 557 211Q509 207 479 193ZM399 198Q430 219 478 222Q435 223 399 198ZM401 257Q429 242 459 246Q428 246 401 257ZM531 121Q558 126 568 141Q548 127 531 121ZM571 213Q592 191 615 188Q593 194 571 213ZM670 237Q687 207 709 200Q688 212 670 237ZM680 137Q693 115 720 93Q699 113 680 137Z"
      />
      <path
        fill="#400920"
        d="M706 68L715 75L707 80ZM734 59Q747 61 744 70L739 68Z"
      />
      <path fill="#fff4cf" d="M726 55L732 56L721 59Z" />
      <g className="bw-eye">
        <ellipse
          cx="621"
          cy="163"
          rx="47"
          ry="30"
          fill="url(#bw-aura)"
          opacity=".64"
        />
        <path fill="#ffefaa" d="M601 169L636 154L628 166Q622 170 601 169Z" />
        <path fill="#3c0922" d="M622 158L624 162L619 168L619 162Z" />
        <path fill="#ffefe6" d="M536 177L622 162L681 155L624 163Z" />
      </g>
    </g>
  );
}
function Village() {
  return (
    <>
      <defs>
        <path
          id="bw-pine"
          d="M0-70L8-45L5-47L12-32L7-34L16-16L11-19L21 0H-21L-11-18L-16-16L-8-34L-13-32L-5-47L-8-45Z"
        />
        <g id="bw-house">
          <path d="M0 0V-20H-4L12-39H36L42-31V-45H47V-26L56-20H52V0Z" />
          <path
            fill="#ed4936"
            d="M8-20H11V-15H8ZM15-20H18V-15H15ZM29-11H32V-6H29ZM38-11H41V-6H38Z"
          />
          <path stroke="#ff6e4c" d="M-3-21L12-39H36" />
        </g>
      </defs>
      <path
        fill="#7c0325"
        d="M0 362Q127 316 268 371Q384 403 489 368T657 375Q814 392 900 296V460H0Z"
      />
      <g fill="#50041e">
        {Array.from({ length: 57 }, (_, i) => (
          <use
            key={i}
            href="#bw-pine"
            transform={`translate(${i * 16} ${393 + 12 * Math.sin(i / 2) - Math.max(0, i - 47) * 4}) scale(${0.3 + ((i * 7) % 11) / 23})`}
          />
        ))}
      </g>
      <g className="bw-birds" fill="#37081b">
        <path d="M747 236q13-3 17 4 3-13 19-17-15 8-18 23-5-8-18-10Zm42-23q12 0 17 9 2-7 14-10-11 7-14 15-6-8-17-14Zm36-24q12 0 14 6 1-10 12-13-9 7-12 17-5-7-14-10ZM348 257q13 2 14 10 4-8 15-6-13 3-15 10-7-9-14-14Zm44 23q12-5 17 1 1-6 10-9-9 5-10 13-7-7-17-5Z" />
      </g>
      <g fill="#27081b">
        <path d="M0 342L235 385L360 371L550 393L702 373L837 359L900 336V463H0Z" />
        {[241, 295, 385, 455, 511, 571, 656, 720, 789].map((x, i) => (
          <use
            key={x}
            href="#bw-house"
            transform={`translate(${x} ${389 + ((i * 7) % 19) - (i > 6 ? 17 : 0)}) scale(${0.94 + (i % 3) * 0.26})`}
          />
        ))}
      </g>
      <g fill="#120817">
        <path d="M567 412V370H560L588 340H603V312H598L618 249L638 312H634V353L650 335H684L721 374H714V427Z" />
        <path stroke="#1b0717" strokeWidth="2.4" d="M618 256V231M611 240H625" />
        <path
          fill="#ff8850"
          d="M612 322q0-13 4 0v10h-4Zm8 0q0-13 4 0v10h-4Zm32 39q4-15 9 0v13h-9Zm-73 10h5v10h-5Z"
        />
        <path stroke="#fc473a" d="M600 311L618 248M636 353L650 335H683" />
        <path d="M0 365Q159 427 308 391T524 394Q717 436 900 350V460H0Z" />
        {[
          0, 39, 88, 154, 183, 242, 345, 445, 467, 489, 755, 810, 832, 860, 892,
        ].map((x, i) => (
          <use
            key={x}
            href="#bw-pine"
            transform={`translate(${x} ${411 + (i % 3) * 10}) scale(${(i < 3 || i > 10 ? 1.45 : 0.63) + (i % 4) * 0.25})`}
          />
        ))}
      </g>
    </>
  );
}

function Burst() {
  return (
    <g className="bw-burst">
      <ellipse cx="602" cy="361" rx="352" ry="283" fill="url(#bw-aura)" />
      <g className="bw-shock" fill="none" stroke="#fff3c4">
        <circle cx="602" cy="361" r="151" strokeWidth="3" />
        <circle cx="602" cy="361" r="143" />
      </g>
      <path
        fill="#fff5c6"
        d="M602 57L614 343L790 185L629 353L957 360L623 373L700 442L610 390L565 562L592 376L355 421L572 368L101 355L578 352L381 126L597 340Z"
      />
    </g>
  );
}

function Embers() {
  return (
    <g>
      {Array.from({ length: 50 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${(i * 167) % 899} ${i % 4 ? 385 - ((i * 37) % 193) : 38 + ((i * 9) % 340)}) scale(${0.55 + (i % 5) * 0.26})`}
        >
          <g
            className="bw-ember"
            style={{
              animationDelay: -(i * 0.43) + 's',
              animationDuration: 2.2 + (i % 5) * 0.4 + 's',
            }}
          >
            {i % 3 === 0 && (
              <circle r="11" fill="url(#bw-aura)" opacity=".52" />
            )}
            <path
              fill={i % 3 ? '#ff5547' : '#ffe197'}
              d="M-1 2L-5-4L2 0L4 5Z"
            />
          </g>
        </g>
      ))}
    </g>
  );
}

export function BloodWolfScene({
  id,
  wolf,
  day,
  heading,
  subtitle,
}: {
  id: string;
  wolf: { id: string; name: string };
  day: number;
  heading: string;
  subtitle: ReactNode;
}) {
  const { directory } = usePlayers();
  return (
    <header className="blood-wolf">
      <div className="bw-art" aria-hidden>
        <svg viewBox="0 0 900 460" focusable="false">
          <Sky />
        </svg>
        <div className="bw-scud" />
        <svg viewBox="0 0 900 460" focusable="false">
          <HowlingWolf />
        </svg>
        <div className="bw-plume" />
        <div className="bw-surge" />
        <svg viewBox="0 0 900 460" focusable="false">
          <Burst />
          <g className="bw-horizon">
            <Village />
          </g>
          <Embers />
        </svg>
      </div>
      <div className="bw-caption">
        <div className="bw-label">第 {day} 天</div>
        <h2 id={id}>{heading}</h2>
        <div className="bw-subtitle">{subtitle}</div>
        <div className="bw-actor">
          <PlayerRef
            member={directory.resolve(wolf.id, wolf.name)}
            size={44}
            numbered
          >
            <bdi>{cleanText(wolf.name)}</bdi>
          </PlayerRef>
        </div>
      </div>
    </header>
  );
}
