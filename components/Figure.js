import { GripHand, HoldingHand, JACKET, OpenHand, Sleeve, SKIN, TrayHand, TROUSERS } from "./Hands";
import { props } from "./Props";

export { HoldingHand };
const HAIR = "#4b2a1d";
const contour = { fill: "none", stroke: JACKET.line, strokeWidth: 3.2, strokeLinecap: "round", strokeLinejoin: "round" };

// Per object: left hand, right hand, object centre.
const grips = {
  fan: [[101, 140], [139, 140], 92],
  laptop: [[66, 104], [174, 104], 94],
  robot: [[74, 112], [166, 112], 98],
  lens: [[112, 172], [128, 194], 86],
  orb: [[74, 108], [166, 108], 90],
  card: [[52, 112], [188, 112], 94],
};

// Hip, knee and ankle are separate groups so startMotion.js can make him walk.
function Leg() {
  return (
    <g className="hip">
      <g className="knee">
        <g className="ankle">
          <path d="M85 486 H107 V522 H85Z" fill={SKIN.shade} />
          <path d="M83 512 C92 517 101 517 109 511 C113 520 116 529 116 538 H52 C51 527 62 524 71 521 C77 519 80 516 83 512Z" fill="#fff" />
          <path d="M72 521 C80 524 85 529 87 536 M80 517 C89 520 94 526 96 534" fill="none" stroke={TROUSERS.base} strokeWidth="3" strokeLinecap="round" />
          <path d="M50 535 C57 531 62 539 70 535 C78 531 84 539 92 535 C100 531 108 536 117 531 C121 541 118 552 107 552 H60 C49 552 46 542 50 535Z" fill={JACKET.line} />
        </g>
        <path d="M72 414 C69 446 64 472 60 498 C78 506 100 506 116 500 C118 470 120 444 121 414 C118 386 74 386 72 414Z" fill={TROUSERS.base} />
        <path d="M116 500 C117 478 118.5 456 119.5 436 C113 456 106 478 104 503 C108 502.5 112 501.5 116 500Z" fill={TROUSERS.dark} />
      </g>
      <path d="M72 300 C71 345 72 385 72 414 C74 440 118 440 121 414 C122 392 122 372 122 350 V300Z" fill={TROUSERS.base} />
      <path d="M80 330 C80 352 84 368 92 380" fill="none" stroke={TROUSERS.dark} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

// The face always stays hidden behind whatever is being held. Pointing at him makes him peek a little.
function Head() {
  return (
    <g className="head">
      <path d="M106 114 V152 Q120 166 134 152 V114Z" fill={SKIN.shade} />
      <path d="M90 80 C82 75 78 83 81 92 C83 101 89 103 93 98Z M150 80 C158 75 162 83 159 92 C157 101 151 103 147 98Z" fill={SKIN.shade} />
      <path d="M89 50 H151 V94 C151 118 137 134 120 134 C103 134 89 118 89 94Z" fill={SKIN.base} />
      <path d="M88 84 C91 95 96 101 103 100 C111 95 129 95 137 100 C144 101 149 95 152 84 V98 C152 124 138 141 120 141 C102 141 88 124 88 98Z" fill={HAIR} />
      <path d="M96 74 h20 v8 a10 10 0 0 1 -20 0z M124 74 h20 v8 a10 10 0 0 1 -20 0z M116 77 h8 M96 77 L85 80 M144 77 L155 80" fill="none" stroke="#e8b23a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M86 72 C76 50 78 30 92 24 C96 8 126 4 142 12 C156 14 162 32 158 46 C158 56 157 64 154 72 C150 66 149 58 147 51 C132 58 110 56 98 47 C93 54 91 63 90 71Z" fill={HAIR} />
      <path d="M97 36 C108 26 128 22 146 27 M106 45 C118 37 134 35 149 40" fill="none" stroke="#754533" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Body() {
  return (
    <g>
      <path d="M104 320 H136 L122 430 Q120 436 118 430Z" fill={TROUSERS.fold} />
      <g transform="translate(240 0) scale(-1 1)"><Leg /></g>
      <Leg />
      <path d="M72 300 H168 V338 C152 350 134 350 120 344 C106 350 88 350 72 338Z" fill={TROUSERS.base} />
      <path d="M121 344 C124 366 124 390 121 412 C117 392 116 366 118 344Z M143 313 H157 L163 352 C158 336 151 323 143 313Z" fill={TROUSERS.fold} />
      <Head />
      <path d="M100 146 C82 148 66 154 60 168 C54 188 58 218 60 246 C61 270 62 290 66 306 C84 316 156 316 174 306 C178 290 179 270 180 246 C182 218 186 188 180 168 C174 154 158 148 140 146 Q120 164 100 146Z" fill={JACKET.base} />
      <path d="M146 312 C158 311 168 309 174 306 C178 290 179 270 180 246 C176 270 164 296 146 312Z" fill={JACKET.fold} />
      <path d="M100 146 C82 148 66 154 60 168 C54 188 58 218 60 246 C61 270 62 290 66 306 C84 316 156 316 174 306 C178 290 179 270 180 246 C182 218 186 188 180 168 C174 154 158 148 140 146" {...contour} />
      <path d="M99 145 Q120 169 141 145 M95 149 Q120 180 145 149 M120 170 C122 210 121 260 119 312 M138 262 Q150 266 158 252" {...contour} />
      <path d="M64 296 C84 306 156 306 176 296" {...contour} />
    </g>
  );
}

// Upper arm, elbow, forearm, cuff. Drawn for the left side and mirrored.
function BentArm({ to }) {
  const [x, y] = to;
  const [ex, ey] = [50, 246];
  const p = (t) => [ex + (x - ex) * t, ey + (y - ey) * t];
  const angle = (Math.atan2(y - ey, x - ex) * 180) / Math.PI;
  const reach = Math.hypot(x - ex, y - ey);
  const [cx, cy] = p(1 - 40 / reach);
  const tube = { d: `M82 178 Q58 206 ${ex} ${ey} L${cx.toFixed(1)} ${cy.toFixed(1)}`, fill: "none", strokeLinejoin: "round" };
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${angle.toFixed(1)})`}>
        <path d="M-40 -11 H-10 V11 H-40Z" fill={SKIN.base} />
      </g>
      <path {...tube} stroke={JACKET.line} strokeWidth="46" />
      <circle cx="82" cy="178" r="25" fill={JACKET.base} />
      <path {...tube} stroke={JACKET.base} strokeWidth="39.5" />
      <path d={`M${ex + 15} ${ey - 16} q-9 12 -22 10`} {...contour} />
      <rect x="-45" y="-22" width="17" height="44" rx="6" fill={JACKET.cuff} transform={`translate(${x} ${y}) rotate(${angle.toFixed(1)})`} />
    </g>
  );
}

const mirror = "translate(240 0) scale(-1 1)";
const flip = ([x, y]) => [240 - x, y];

function Card({ name, role }) {
  return (
    <g>
      <rect x="-72" y="-39" width="144" height="82" rx="4" fill="#d8c6ea" /><rect x="-72" y="-41" width="144" height="80" rx="4" fill="#fff" />
      <text className="card-name" textAnchor="middle" y={role ? 5 : 12} textLength={name.length > 5 ? 88 : undefined} lengthAdjust="spacingAndGlyphs">{name}</text>
      {role && <text className="card-role" textAnchor="middle" y="24">{role}</text>}
    </g>
  );
}

function Person({ prop, name, role }) {
  const [left, right, y] = grips[prop];
  return (
    <g>
      <Body />
      <BentArm to={left} />
      <g transform={mirror}><BentArm to={flip(right)} /></g>
      <g transform={`translate(120 ${y})`}>{prop === "card" ? <Card name={name} role={role} /> : props[prop]}</g>
      <g transform={`translate(${left.join(" ")})`}><GripHand /></g>
      <g transform={`translate(${right.join(" ")}) scale(-1 1)`}><GripHand /></g>
    </g>
  );
}

const Shadow = () => <path d="M34 549 a46 7 0 1 0 92 0 a46 7 0 1 0 -92 0 M114 549 a46 7 0 1 0 92 0 a46 7 0 1 0 -92 0" fill="#e58a84" />;

export function Figure({ prop, name, role, crop = false }) {
  return (
    <svg className="figure" viewBox={crop ? "20 -30 200 285" : "0 0 240 560"} aria-hidden="true">
      {!crop && <Shadow />}
      <Person prop={prop} name={name} role={role} />
    </svg>
  );
}

export function ReachingArm() {
  return (
    <svg viewBox="0 -60 440 120" aria-hidden="true">
      <Sleeve length={330} />
      <g transform="translate(332 0)"><OpenHand /></g>
    </svg>
  );
}

// The fan-out. Per object: side, arm angle above horizontal, arm length, object offset from the wrist, label x and y.
const arms = {
  laptop: [-1, -9, 222, [44, -39], [-358, 190]],
  robot: [-1, 20, 236, [44, -45], [-358, 74]],
  fan: [-1, 50, 214, [12, -58], [-268, -34]],
  orb: [1, 3, 232, [44, -45], [358, 138]],
  lens: [1, 41, 222, [12, -84], [262, -20]],
};
const carried = ["laptop", "robot", "orb"];

// Each arm is its own layer, pivoting at the shoulder, so the browser can swing it without redrawing.
function ExtraArm({ prop, order }) {
  const [side, angle, length, [x, y]] = arms[prop];
  const tray = carried.includes(prop);
  return (
    <svg className="limb" data-prop={prop} data-order={order} viewBox="-460 -90 920 650" aria-hidden="true" style={{ "--fold": `${side * (angle + 75)}deg`, transformOrigin: `${((460 + side * 34) / 9.2).toFixed(2)}% ${(280 / 6.5).toFixed(2)}%` }}>
      <g transform={`translate(${side * 34} 190) scale(${side} 1) rotate(${-angle})`}>
        <Sleeve length={length} />
        <g transform={`translate(${length} 0) rotate(${angle})`}>
          {tray && <TrayHand />}
          <g transform={`translate(${x} ${y}) scale(${side * 0.8} .8)`}>{props[prop]}</g>
          {!tray && <g transform="translate(6 0)"><GripHand thumb /></g>}
        </g>
      </g>
    </svg>
  );
}

export function ManyArms({ team, name, role }) {
  const order = ["fan", "lens", "robot", "orb", "laptop"];
  return (
    <div className="many" role="img" aria-label={`Illustration of ${name} in a cream jacket and wide lilac trousers, face hidden behind a name board, with extra arms holding objects for ${team.map((t) => t.title.toLowerCase()).join(", ")}`}>
      {Object.keys(arms).map((p) => <ExtraArm key={p} prop={p} order={order.indexOf(p)} />)}
      <svg viewBox="-460 -90 920 650" aria-hidden="true">
        <g transform="translate(-120 0)"><Shadow /><Person prop="card" name={name} role={role} /></g>
        <g className="labels">
          {team.map(({ title, prop }) => <text key={title} data-prop={prop} x={arms[prop][4][0]} y={arms[prop][4][1]} textAnchor={arms[prop][0] < 0 ? "end" : "start"}>{title}</text>)}
        </g>
      </svg>
    </div>
  );
}
