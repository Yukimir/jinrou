import { memo } from 'react';
import { PlayerRef, usePlayers } from '../players/focus';
import { cleanText } from '../players/directory';
import type { Departure } from './reports';
import './departure.css';

// 按到画面中心的距离压缩边缘。只处理建筑轮廓，避免文字和点击区域变形。
function lens(x: number, y: number) {
  const dx = x - 420,
    dy = y - 253;
  const k = 1 / Math.sqrt(1 + (dx * dx + dy * dy) / 940000);
  return [420 + dx * k, 253 + dy * k];
}

function facade(...corners: [number, number][]) {
  let [a, b] = corners[corners.length - 1];
  let [u, v] = lens(a, b);
  let d = `M${u} ${v}`;
  for (const [x, y] of corners) {
    // 用边的两个端点与中点，还原广角下略微弯曲的直线。
    const [cx, cy] = lens((a + x) / 2, (b + y) / 2);
    const [endX, endY] = lens(x, y);
    const ctrlX = 2 * cx - (u + endX) / 2;
    const ctrlY = 2 * cy - (v + endY) / 2;
    d += `Q${ctrlX} ${ctrlY} ${endX} ${endY}`;
    [a, b] = [x, y];
    [u, v] = [endX, endY];
  }
  return d + 'Z';
}

const Village = memo(function Village() {
  return (
    <g aria-hidden="true">
      <defs>
        <radialGradient
          id="ex-sky"
          cx=".32"
          cy=".77"
          r=".92"
          gradientTransform="translate(0 -.27) scale(1 1.34)"
        >
          <stop stopColor="#ffdf80" />
          <stop offset=".25" stopColor="#ec9859" />
          <stop offset=".45" stopColor="#74b0b8" />
          <stop offset=".68" stopColor="#277c99" />
          <stop offset="1" stopColor="#0d394f" />
        </radialGradient>
        <radialGradient id="ex-glow">
          <stop stopColor="#fffee2" />
          <stop offset=".34" stopColor="#ffde72" stopOpacity=".92" />
          <stop offset="1" stopColor="#fcb749" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ex-wall">
          <stop stopColor="#171d28" />
          <stop offset="1" stopColor="#823e2c" />
        </linearGradient>
        <linearGradient id="ex-cloud" x2=".3" y2="1">
          <stop stopColor="#fffdee" />
          <stop offset="1" stopColor="#ffe1a3" />
        </linearGradient>
        <radialGradient id="ex-edges" r=".68">
          <stop offset=".62" stopColor="#030f1d" stopOpacity="0" />
          <stop offset="1" stopColor="#030f1d" stopOpacity=".42" />
        </radialGradient>
      </defs>
      <rect width="840" height="506" fill="url(#ex-sky)" />
      <g className="ex-haze">
        <circle cx="255" cy="343" r="275" fill="url(#ex-glow)" />
        <circle cx="255" cy="343" r="91" fill="#fff5c6" />
      </g>
      <g className="ex-clouds" fill="url(#ex-cloud)">
        <path
          opacity=".3"
          d="M-16 143Q85 192 298 209L202 209Q32 198-16 169ZM-12 71Q86 146 257 172L158 163 204 176Q55 146-12 105ZM40 516Q184 490 302 414L258 451Q363 411 382 379Q323 448 241 489L268 475Q188 519 162 521Z"
        />
        <path
          opacity=".77"
          d="M-18 161Q76 212 234 214L156 222 181 225Q69 224-18 208ZM-3 254Q75 269 223 245L140 270 183 265Q90 299-2 295ZM51 514Q277 436 341 365L293 415 365 367Q304 434 189 488L231 477 174 512Z"
        />
        <path
          opacity=".5"
          d="M917 23Q813 151 622 205L675 181 639 187Q789 142 917-21ZM925 131Q805 212 670 220L734 204 708 205Q820 175 925 77ZM933 373Q784 417 704 373L821 384 786 369Z"
        />
        <path
          opacity=".9"
          d="M916 186Q777 264 615 247L725 237 678 236Q841 207 915 159ZM930 284Q840 326 716 299L799 299 775 294Q867 294 929 257ZM-10 368Q95 360 205 307L144 345 184 339Q115 387 17 411Z"
        />
        <path
          opacity=".4"
          d="M603 36Q701 13 752-26L828-21Q733 17 603 36ZM600 509Q536 449 530 412L578 458 563 436Q620 495 691 508Z"
        />
      </g>
      <g className="ex-west">
        <g fill="none" stroke="#2c343a" strokeWidth="2">
          <path d="M-44 178Q-15 252 113 281M-22 138Q-12 251 118 280M-44 160Q-16 230 126 260" />
        </g>
        <path
          fill="#6e352b"
          d={facade([-88, 542], [101, 269], [167, 290], [87, 604])}
        />
        <path
          fill="#f1a04c"
          d={facade([167, 290], [113, 318], [-1, 559], [56, 610])}
        />
        <path
          fill="#e06632"
          d={facade([167, 290], [147, 305], [42, 549], [65, 571])}
        />
        <path
          fill="#2a2428"
          d={facade([-83, 554], [75, 283], [117, 318], [-4, 566])}
        />
        <path d="M95 377l18-30q11-12 15-1l-12 24Z" fill="#53282a" />
        <path d="m108 351 6 9m-8 6 12-16" stroke="#cc6f33" strokeWidth="1.5" />
        <path
          fill="#151e28"
          d={facade([42, 314], [88, 271], [176, 279], [170, 302], [117, 331])}
        />
        <path
          fill="#ee9548"
          d={facade([99, 304], [179, 281], [165, 301], [114, 320])}
        />
        <path
          fill="url(#ex-wall)"
          d={facade(
            [62, 292],
            [117, 234],
            [162, 243],
            [171, 254],
            [158, 283],
            [113, 308],
          )}
        />
        <path
          fill="#ffbf5c"
          d={facade([117, 305], [150, 245], [177, 244], [156, 284])}
        />
        <path
          fill="#182333"
          d="M88 284l25-26q9-8 11 0l-21 32Zm43 7 17-30q6-7 11-3l-10 24Z"
        />
        <path
          fill="#2c2530"
          d={facade([87, 231], [228, 175], [178, 258], [141, 257])}
        />
        <path fill="#b6653a" d={facade([227, 175], [140, 256], [181, 255])} />
        <path fill="#fbc167" d={facade([227, 175], [164, 253], [175, 255])} />
        <path
          fill="none"
          stroke="#27272a"
          strokeWidth="3.5"
          d="M230 177l33-35m-26 5 20 19"
        />
        <path
          fill="#111c27"
          d={facade([-110, 116], [48, 258], [64, 341], [23, 578], [-92, 584])}
        />
        <path
          fill="#713727"
          d={facade([-64, 188], [47, 268], [33, 420], [-78, 478])}
        />
        <path
          fill="#ffb750"
          d={facade([-34, 287], [22, 317], [11, 369], [-47, 358])}
        />
        <path
          fill="#19212b"
          d={facade([-122, 144], [65, 263], [48, 292], [-92, 222])}
        />
        <path
          fill="#da7a37"
          d={facade([-69, 172], [64, 262], [57, 268], [-74, 188])}
        />
        <path
          d="M268 210q9-2 14 5 3-9 14-12m-12 38q6-1 10 4 3-7 10-8m-56-5q4-1 8 3 2-6 9-7"
          fill="none"
          stroke="#122635"
          strokeWidth="2.5"
        />
      </g>
      <g className="ex-east">
        <path
          fill="#21303c"
          d={facade([921, 65], [806, 192], [775, 237], [864, 532], [921, 554])}
        />
        <path
          fill="#aa5232"
          d={facade([818, 181], [766, 231], [851, 536], [900, 546])}
        />
        <path
          fill="#4c3030"
          d={facade([816, 271], [792, 279], [815, 339], [850, 340])}
        />
        <path
          fill="#ffba68"
          d={facade([785, 199], [760, 222], [838, 532], [860, 543])}
        />
        <path
          fill="#122331"
          d={facade([925, 85], [768, 235], [726, 195], [780, 178], [909, 51])}
        />
        <path
          fill="#d17745"
          d={facade([727, 195], [747, 202], [927, 46], [868, 72])}
        />
        <path
          fill="#212430"
          d={facade([743, 194], [719, 144], [729, 135], [780, 181])}
        />
        <path
          stroke="#352a29"
          strokeWidth="2"
          fill="none"
          d="M901-6Q863 77 715 169M892-22Q853 43 720 164"
        />
        <path
          fill="#55302d"
          d={facade([793, 213], [819, 189], [869, 253], [814, 296])}
        />
        <path
          fill="#1c2131"
          d={facade([805, 219], [818, 205], [831, 233], [815, 251])}
        />
        <path
          fill="#fbad55"
          d={facade([804, 224], [814, 215], [826, 235], [814, 244])}
        />
        <path
          fill="#d17943"
          d={facade([789, 261], [858, 237], [865, 245], [789, 268])}
        />
        <path
          fill="#192431"
          d={facade([790, 266], [876, 244], [878, 256], [795, 274])}
        />
        <path
          fill="#202230"
          d={facade([872, 252], [760, 375], [634, 548], [930, 585])}
        />
        <path
          fill="#111824"
          d={facade([914, 288], [807, 354], [735, 527], [922, 585])}
        />
      </g>
      <g className="ex-witness" fill="#081624">
        <path d="M-36 532V402l37 31 34-19 6-14-6-17-12-28 11-17 25-2 14 11-2 13 6 6 7 15-3 8-13 15L92 424l43 31 23 63Z" />
        <path d="m53 333 17 11 2 14 12 20-14-14-3-16zm25 78 32 17 56-30 3-14 23-19 4 3-12 17 10-1 4 5-15 10-8 13-74 65Z" />
        <path fill="#ffa84c" d="m76 401 26 23 54-24-50 32Z" />
        <path d="M721 519l41-52 23-28-2-24 13-43 44-7 20 30v138Z" />
      </g>
      <rect width="840" height="506" fill="url(#ex-edges)" />
    </g>
  );
});

// 从机腹往上看，旋翼盘在尾梁、机身和两条滑橇的后面。
const Helicopter = memo(function Helicopter() {
  return (
    <g
      aria-hidden="true"
      className="ex-heli"
      transform="translate(465 109) rotate(-17) scale(.84) translate(52 -22)"
    >
      <defs>
        <linearGradient id="ex-paint" x2=".05" y2="1">
          <stop stopColor="#819caf" />
          <stop offset=".13" stopColor="#3a525f" />
          <stop offset=".38" stopColor="#142634" />
          <stop offset=".75" stopColor="#0b1825" />
          <stop offset=".89" stopColor="#2d3a40" />
          <stop offset="1" stopColor="#b17742" />
        </linearGradient>
        <linearGradient id="ex-glass" x2=".27" y2="1">
          <stop stopColor="#d6fbf3" />
          <stop offset=".3" stopColor="#709ba9" />
          <stop offset=".6" stopColor="#295879" />
          <stop offset="1" stopColor="#142638" />
        </linearGradient>
        <radialGradient id="ex-lamp">
          <stop stopColor="#fffef2" />
          <stop offset=".2" stopColor="#ffe794" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffab34" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ex-beam" x2=".1" y2="1">
          <stop stopColor="#fffccc" stopOpacity=".6" />
          <stop offset="1" stopColor="#fffbd1" stopOpacity="0" />
        </linearGradient>
        <g id="ex-blade">
          <path
            d="M6-3 26-3 34-6 176-7 187-3 185 6 32 6 26 3 6 3Z"
            fill="#0b2131"
          />
          <path d="M33 4 177 2l8 4H32Z" fill="#495962" />
          <path d="m169-7 6 0v13h-6zm9 1 9 3-2 9h-7Z" fill="#f7af55" />
          <path
            d="M34 7 185 7A186 186 0 0 1 167 80Z"
            fill="#0e293b"
            opacity=".12"
          />
          <path
            d="M182 12a182 182 0 0 1-41 103M171 8a171 171 0 0 1-9 46"
            fill="none"
            stroke="#fffde2"
            strokeWidth="1.6"
            opacity=".6"
          />
        </g>
      </defs>
      <g transform="translate(-8 -15) scale(1 .77)">
        <circle r="185" fill="#0b2338" opacity=".09" />
        <circle r="179" fill="none" stroke="#eef9ed" opacity=".3" />
        <g className="ex-rotor">
          {[0, 90, 180, 270].map((angle) => (
            <use
              key={angle}
              href="#ex-blade"
              transform={'rotate(' + angle + ')'}
            />
          ))}
        </g>
      </g>
      <g fill="#0b1824">
        <path
          d="M-197-6l21-4 12 3 124-15 2 40-126-11-16 4-17-6Z"
          fill="url(#ex-paint)"
          stroke="#0e2030"
          strokeWidth="2"
        />
        <path d="m-185 0 120-9 14 17Z" fill="#08131e" />
        <path d="m-188 0 4-20 13 7 6 8-4 15-20 6Z" />
        <path
          d="m-168-2-12-38 12-1 24 34v13l-23 31-13 1 12-35Z"
          fill="url(#ex-paint)"
          stroke="#0f1d29"
          strokeWidth="2"
        />
        <path
          d="m-179 35 15-3-4 7-12-1ZM-181-41l13-1 3 5-14 2Z"
          fill="#e6a152"
        />
        <path d="m-110-11 6-1 5 23-6-1zm9-1 6-1 6 25-6-1Z" fill="#f2ae59" />
        <g transform="translate(-189 7) rotate(-13) scale(1 .67)">
          <circle r="31" opacity=".23" />
          <g className="ex-tail">
            <path d="M-3-36h6v72h-6Zm-33 33h72v6h-72Z" />
            <path
              d="M-3-28h6m-6 56h6M-28-3v6m56-6v6"
              stroke="#ffce77"
              strokeWidth="4"
            />
          </g>
          <circle r="5" stroke="#97978a" />
        </g>
        <path
          d="m-78-23 21-10 48-2 40-8 37 5Q99-30 105-1 107 25 82 38L53 48 1 45-50 30-79 14-94-2Z"
          fill="url(#ex-paint)"
          stroke="#0b1b29"
          strokeWidth="2.5"
        />
        <path
          d="M24-40 Q76-52 99-16l-17 8-26-7L32-29ZM103-9 Q109 22 81 35L56 42l10-15 15-9 4-21Z"
          fill="url(#ex-glass)"
          stroke="#0b1b29"
          strokeWidth="3"
        />
        <path
          d="m48-40 26 3 16 15-12-1Zm40 53 12-13-4 17-17 12Z"
          fill="#e7fff6"
          opacity=".47"
        />
        <path d="M81 33q-31 23-80 10l-49-14 51 11q48 10 78-7Z" fill="#ffc163" />
        <path
          d="M-77-14-46-26 17-30l47 12L82-2 79 18 52 37 0 39-49 26-73 14-86-3Z"
          fill="#0b1722"
        />
        <path
          d="m-49-21 47-4 35 5 26 10-39-5-28 2-42 1Zm-20 27 46 13 64 3 18-4-22 13-48-2-42-12Z"
          fill="#213446"
        />
        <path
          d="m-38-11 34-1v30l-34-5Zm41 0 35 1L55 0l-1 15-49 1Z"
          stroke="#354655"
          strokeWidth="1"
          fill="#101e2b"
        />
        <path
          d="M-52-8h8M-52-3h8M-52 2h8M-52 7h8M12-6v18m5-18v18m5-18v18m5-18v18"
          stroke="#354958"
          strokeWidth="2"
        />
        <path
          d="M-49 15 3 27l38 1M-39-20l49-2"
          fill="none"
          stroke="#8ca6ab"
          strokeDasharray="1 5"
        />
        <path
          d="M-76-21-43-19-28-9v13l-9 14-28 8M59-30 40-25 32-10V7l10 20 30 17"
          fill="none"
          stroke="#050d16"
          strokeWidth="7"
        />
        <path
          d="m-79-20 35 2 15 10m-3 12-6 12-27 9M60-30 41-24 33-10M34 8l9 18 26 15"
          fill="none"
          stroke="#798b8e"
          strokeWidth="1.6"
        />
        <path
          d="M-84-31Q-10-44 62-46q17 0 22 7M-86 27Q-3 44 65 55q18 4 26-3"
          stroke="#06121f"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M-84-33Q-10-46 62-48q17 0 22 7"
          stroke="#98b8c0"
          strokeWidth="1.7"
          fill="none"
        />
        <path
          d="M-85 29Q-3 46 65 57q18 4 26-3"
          stroke="#ffbd68"
          strokeWidth="1.8"
          fill="none"
        />
        <path d="M-59 20v12m6-10v12m8-10v11" stroke="#beb6a5" strokeWidth="3" />
        <g className="ex-beacon">
          <circle cx="-78" cy="-30" r="3.5" fill="#24edd5" />
          <circle cx="-4" cy="7" r="8" fill="#ff2900" opacity=".23" />
          <circle cx="-4" cy="7" r="3" fill="#ff6048" />
        </g>
        <g transform="translate(70 7)">
          <circle r="12" stroke="#4b5660" strokeWidth="2" />
          <circle r="29" fill="url(#ex-lamp)" />
          <path
            d="M-60 0-4-2 0-27 3-2 61 0 3 2 0 26-3 2Z"
            fill="#fff2c4"
            opacity=".75"
          />
          <circle r="6" fill="#fffef1" />
          <path
            d="M-4 2 4 2 49 236-152 233Z"
            fill="url(#ex-beam)"
            opacity=".54"
          />
        </g>
      </g>
    </g>
  );
});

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
      y={agent ? -28 : 20}
      width={width}
      height={agent ? 160 : 110}
    >
      <PlayerRef member={member} size={agent ? 86 : 52} className="ex-ref">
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
  const slotWidth = 128;
  const width = 20 + captured.length * slotWidth;
  const shellScale = width / 276;
  return (
    <g className="ex-case">
      <path
        d="M-26 20V6Q-26 0-20 0H20Q26 0 26 6V20"
        fill="none"
        stroke="#060e16"
        strokeWidth="9"
      />
      <path
        d="M-24 10V6Q-24 0-19 0H19Q24 0 24 6V10"
        fill="none"
        stroke="#efc574"
        strokeWidth="2"
      />
      <g transform={`scale(${Math.min(1, 1 / shellScale)})`}>
        <g transform={`scale(${shellScale} 1)`}>
          <path
            d="M-129 15-146 30Q-154 83-154 125L-129 152 99 152 135 127Z"
            stroke="#06101a"
            strokeWidth="6"
            strokeLinejoin="round"
            fill="#182c3c"
          />
          <path
            d="M-153 122-135 131Q-35 143 137 127L104 153Q-9 161-129 152Z"
            fill="#070f1c"
            stroke="#050c13"
            strokeWidth="4"
          />
          <path
            d="m-151 124 3-73 7-13-6 82 24 27 185 2-187 3Zm234 23 40-11-20 14Z"
            fill="#3e4850"
          />
          <path d="M-139 138 121 139 105 146-130 145Z" fill="#121f28" />
          <path
            d="m-121 151 30 1-2 6-24-1zm176 1 28-1-4 6-25 1Z"
            fill="#050c10"
          />
          <path
            d="M-122 12Q0 15 117 9Q126 9 128 19L138 120Q139 130 130 131Q0 146-133 139Q-142 139-141 128L-133 22Q-132 12-122 12Z"
            fill="url(#ex-paint)"
            stroke="#07131f"
            strokeWidth="6"
          />
          <path
            d="M-123 15Q-2 18 117 12Q124 12 125 20L135 119Q136 126 128 128Q0 143-132 136Q-138 136-138 128L-130 24Q-130 15-123 15Z"
            stroke="#e1b778"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M-122 23Q5 25 118 19L127 121Q0 133-129 128Z"
            fill="#101f2b"
            stroke="#050e17"
            strokeWidth="4"
          />
          <path
            d="m-135 34 3-17 6-6h18l-2 9-13 1-2 13Zm242-24 14-2 8 6 1 13-8 1-2-10h-13Zm-248 105 9 1-1 15 15 1v9l-17-1-7-6Zm273-8 8-1 2 19-5 7-20 2-1-9 16-1Z"
            fill="#d5a76b"
          />
          <path
            d="m-85 12 21 1-1 11-21-1Zm147-1 20-1 1 11-21 1Z"
            stroke="#583f31"
            strokeWidth="2"
            fill="#efbf7d"
          />
          <path
            d="M-81 17h12m136-1 11-1m-225 96 3-26m-1-16 2-22"
            stroke="#8d6038"
            strokeWidth="3"
          />
          <path
            d="M-129 23h3m248-5h3m-262 115h3m266-10h3"
            stroke="#392c24"
            strokeWidth="3"
          />
        </g>
        {captured.map((person, i) => (
          <g
            key={person.id}
            transform={`translate(${(i - (captured.length - 1) / 2) * slotWidth} 0)`}
          >
            {i > 0 && <path d="M-64 25v102" stroke="#67563d" strokeWidth="2" />}
            <Portrait person={person} />
          </g>
        ))}
      </g>
    </g>
  );
}

// 左手握住绳结，左脚踏在下面第四根横档，背部、鞋底和箱底朝向地面。
function Agent({ report }: { report: Departure }) {
  return (
    <g className="ex-suit">
      <g aria-hidden="true">
        <defs>
          <linearGradient id="ex-suitcloth" x2=".95" y2=".24">
            <stop stopColor="#465665" />
            <stop offset=".28" stopColor="#1e3447" />
            <stop offset=".7" stopColor="#122539" />
            <stop offset="1" stopColor="#091321" />
          </linearGradient>
          <linearGradient id="ex-leather" x2=".25" y2="1">
            <stop stopColor="#283f51" />
            <stop offset=".48" stopColor="#0c1624" />
            <stop offset="1" stopColor="#050b13" />
          </linearGradient>
        </defs>
        <path
          d="M-93 173-106 195l5 12 27 5 17-5-6-9-4-24Z"
          fill="url(#ex-leather)"
        />
        <path
          d="M-103 204q24 5 39 0l8 4-18 10-28-6Z"
          fill="#0b111b"
          stroke="#43484a"
          strokeWidth="2"
        />
        <path d="M-93 212l22 3-4 6-15-2Z" fill="#030912" />
        <path
          d="M-11 112-53 114Q-98 119-109 139L-101 164-98 186-59 189-61 160-6 166 17 145Z"
          fill="url(#ex-suitcloth)"
          stroke="#0b1621"
          strokeWidth="2"
        />
        <path
          d="m-98 141 32-12-8 9 49 3-44 6 6 33-14-16-3-13-18-5Z"
          fill="#0c1828"
        />
        <path
          d="M-42 120-94 136-106 149-101 176-111 147-105 135-92 128Z"
          fill="#ffb962"
        />
        <path d="m-96 174 26 3-19 1 27 4-2 4-30-4Z" fill="#314256" />
        <path
          d="M-12 110 52 107l33 36Q98 154 95 177l-4 43-51 7-8-52-59-20Z"
          fill="#0a1420"
        />
        <path
          d="M17 129 49 128l36 27-14 14-26-9-21-4ZM41 181l21-5 25-15-12 19-21 27Z"
          fill="#192c40"
        />
        <path
          d="m90 164-4 29-28 20 31-10 5-14zm-62-13-16-1 31 15 22 1Z"
          fill="#2d4254"
        />
        <g className="ex-leg">
          <path
            d="M37 195 81 179l28 18 6 14-7 34-43 5-24-19Z"
            fill="url(#ex-leather)"
            stroke="#050c14"
            strokeWidth="3"
          />
          <path d="m38 199 36-13-21 18 3 18 9 16-21-12Z" fill="#52616c" />
          <path
            d="M56 198Q67 181 93 184L106 193Q116 205 112 221L114 246Q115 256 104 261L76 268Q63 270 61 257L57 235Q44 215 56 198Z"
            fill="#050b13"
            stroke="#334351"
            strokeWidth="2.5"
          />
          <path
            d="M59 199Q69 187 87 188Q105 189 106 209L104 225 65 235Q48 212 59 199ZM66 246l43-11 1 16-42 11Z"
            fill="#1a2531"
          />
          <path
            d="m56 210 44-13m-42 20 45-13m-43 20 44-13m-41 19 41-12M72 253l31-9"
            stroke="#0e1722"
            strokeWidth="3"
          />
          <path
            d="M56 198Q48 217 62 238l5 23-6-7-2-15Q44 215 56 198Z"
            fill="#d69252"
          />
        </g>
        <path
          d="M-12 48-29 48-48 49-40 12-56 4-76 38Q-82 48-74 61L-36 92-14 76Z"
          fill="url(#ex-suitcloth)"
          stroke="#071522"
          strokeWidth="2"
        />
        <path
          d="m-73 41 19-28-12 32 13 11-22-5Zm23 8 12-2-21 16-10-7Z"
          fill="#526675"
        />
        <path d="m-57 9 4-8 16 6-4 9Z" fill="#ffefcb" />
        <path d="m-53 4-4-9 6-9 5-4 4 6 8 1 2 6-4 8-8 7Z" fill="#b56337" />
        <path
          d="m-56-4 5-11 4 6 10-2 4 2-1 3-8 1 8 1-2 4-9-1 6 4-5 3-9-3Z"
          fill="#f3ad6c"
        />
        <path
          d="M38 43Q57 31 84 42L139 34 187 12l13 28-47 36-76 14-25-5Z"
          fill="url(#ex-suitcloth)"
          stroke="#071321"
          strokeWidth="2"
        />
        <path
          d="m72 52 72-15 35-17-11 14-33 17-36 8 27 2-49 18Z"
          fill="#30455a"
        />
        <path d="M116 78l32-16 10-12 24-12-22 15 28-12-38 31Z" fill="#071220" />
        <path d="m183 12 10-3 12 28-9 6Z" fill="#f9e5be" />
        <path d="m185 12 13 28" stroke="#aa7a49" strokeWidth="3" />
        <circle
          cx="194"
          cy="27"
          r="7"
          fill="#102332"
          stroke="#d09e65"
          strokeWidth="2.5"
        />
        <path d="M-15 37 12 35 43 40l4 15-61 6Z" fill="#fcdfad" />
        <path
          d="M-37 46Q-27 38 0 40L33 38Q59 33 82 46L67 95 62 119 96 149 24 161 9 135-5 162Q-49 157-78 173L-46 121-41 101Z"
          fill="url(#ex-suitcloth)"
          stroke="#071421"
          strokeWidth="2"
        />
        <path
          d="M-38 49Q-7 39 10 45L7 112Q-6 102-38 54L-20 105-44 133-39 90Z"
          fill="#2b4154"
        />
        <path
          d="M-29 74-6 103-18 100-41 126-3 113 6 127l-35-4-33 37 43-12 15 6 11-24-9-21Zm103-14L61 109l-28-4 32-30-40 28 12-19-24 18 2-51Z"
          fill="#122337"
        />
        <path
          d="m60 111-40 1 27 3-22 11 31-4 22 21-47-6 33 8-39 14 66-11Z"
          fill="#07111e"
        />
        <path
          d="M8 50 10 117 9 134m-46-84 9 20m100-25-4 19"
          stroke="#071522"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M-42 96-53 105-64 142-91 165-103 169-86 150-60 137Z"
          fill="#892b21"
          className="ex-lining"
        />
        <path
          d="m-24 47 7 2 1 38 5 33 4 13-12-2-6-45zm70 0 12-4 2 37-12 53-11-5 8-43Z"
          fill="#071320"
        />
        <path
          d="M-19 54 -18 89 -13 124 M53 53 53 88 44 126"
          stroke="#59717a"
          strokeWidth="1.8"
          fill="none"
        />
        <g transform="translate(14 114) rotate(-7)">
          <rect
            x="-35"
            y="-13"
            width="70"
            height="26"
            rx="3"
            fill="#071522"
            stroke="#607184"
            strokeWidth="1.5"
          />
          <text
            x="1"
            y="7"
            textAnchor="middle"
            fontFamily="Arial,sans-serif"
            fontWeight="900"
            fontSize="20"
            letterSpacing="3"
            fill="#fce4ac"
          >
            SCP
          </text>
        </g>
        <path d="m-31 113-18 9-35 51 27-17 30-1-23-8 19-23Z" fill="#35485b" />
        <path d="M-42 96-49 124-83 171-55 126Z" fill="#ffb158" />
      </g>
      <g transform="translate(10 10) rotate(-23)">
        <g className="ex-level">
          <g transform="translate(0 -18)">
            <Portrait person={report.agent} agent />
          </g>
        </g>
      </g>
      <g transform="translate(213 25) rotate(-23)">
        {report.captured.length > 0 && <Case captured={report.captured} />}
        <path
          d="m-18 0-5-17 20-5 10 8 9 5 4 10-5 5-3-7-1 8-5 1-1-9-2 9-6-1-1-8-2 8-5-2-1-7-4 7Z"
          fill="#ce7648"
        />
        <path
          d="m-22-15 16-5 6 5-7 3 17 2 6 4 2 8-4-2-3-5-1 9-4 1-2-11-2 11-4-1-2-9-2 8-4-1-2-8-5 5Z"
          fill="#ffc880"
        />
      </g>
    </g>
  );
}

// 每个数对分别是这一节的投影长度和末端横档的半宽。
const rungs = [
  [15, 16],
  [20, 23],
  [25, 32],
  [32, 44],
  [33, 55],
  [44, 68],
  [57, 86],
  [74, 112],
  [98, 146],
  [128, 196],
];
const grip = 3;
const foothold = 7;
function Ladder({ report, index = 0 }: { report: Departure; index?: number }) {
  const top = rungs[index - 1]?.[1] ?? 11;
  const [length, bottom] = rungs[index];
  const scale = bottom / 30;
  const cord = `M${-top} 0L${-bottom} ${length}M${top} 0L${bottom} ${length}`;
  // 手和脚之间的梯段由身体撑住，其余各段绕上一节横档摆动。
  const braced = index > grip && index <= foothold;
  return (
    <g
      className={braced ? 'ex-braced' : 'ex-link'}
      style={braced ? undefined : { animationDelay: `${index * 0.15 - 3}s` }}
    >
      <path
        d={cord}
        stroke="#0b1622"
        strokeWidth={scale * 5}
        strokeLinecap="round"
      />
      <path
        d={cord}
        transform={'translate(' + scale + ' 0)'}
        stroke="#b8844d"
        strokeWidth={scale * 1.2}
      />
      <g transform={`translate(0 ${length})`}>
        <g transform={'scale(' + scale + ')'}>
          <path
            d="M-33 0h66"
            stroke="#0b1621"
            strokeLinecap="round"
            strokeWidth="8"
          />
          <path d="M-29-2h58" stroke="#728087" strokeWidth="2" />
          <path d="M-27 3h54" stroke="#c88141" strokeWidth="1.5" />
          {[-30, 30].map((x) => (
            <g key={x} transform={'translate(' + x + ' 0)'}>
              <rect
                x="-4"
                y="-6"
                width="8"
                height="12"
                rx="2"
                fill="#1b2932"
                stroke="#08121d"
              />
              <path d="M-4-3 4-4m-8 4 8-1" stroke="#94653c" strokeWidth="1.5" />
            </g>
          ))}
        </g>
        {index + 1 < rungs.length && (
          <Ladder report={report} index={index + 1} />
        )}
        {index === grip && <Agent report={report} />}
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
          aria-label="从软梯下方仰望携带收容物乘直升机撤离的玩家"
        >
          <Village />
          <g className="ex-flight">
            <g className="ex-move">
              <g className="ex-hover">
                <Helicopter />
                <g transform="translate(465 109) rotate(23)">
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
