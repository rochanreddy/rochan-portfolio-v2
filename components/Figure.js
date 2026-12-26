import { BUTTON, GripHand, HoldingHand, OpenHand, SHIRT, Sleeve, SKIN, TrayHand, TROUSERS } from "./Hands";
import { props } from "./Props";

export { HoldingHand };
const CREAM = "#fff4dc";

// Per object: left hand, right hand, object centre, hat brim height.
const grips = {
  fan: [[101, 140], [139, 140], 92, 43],
  laptop: [[66, 104], [174, 104], 94, 45],
  robot: [[74, 112], [166, 112], 98, 42],
  lens: [[112, 172], [128, 194], 86, 40],
  orb: [[74, 108], [166, 108], 90, 46],
  tv: [[63, 108], [177, 108], 94, 45],
  card: [[52, 112], [188, 112], 94, 45],
};

function Hat({ y }) {
  return (
    <g transform={`translate(120 ${y})`}>
      <g className="hat">
        <path d="M-34 0 C-36 -30 -24 -46 0 -46 C24 -46 36 -30 34 0Z" fill={CREAM} />
        <path d="M10 -45 C28 -41 36 -26 34 0 H16 C22 -16 20 -34 10 -45Z" fill="#e8d3b4" />
        <path d="M-34.5 -13 Q0 -6 34.5 -13 L34 1 H-34Z" fill="#d08d7e" /><path d="M20 -10 Q28 -11 34.5 -13 L34 1 H18Z" fill="#ac6c5e" />
        <path d="M-56 -5 C-50 3 -26 4 0 4 C26 4 50 3 56 -5 C57 7 34 13 0 13 C-34 13 -57 7 -56 -5Z" fill={CREAM} />
        <path d="M56 -5 C57 7 34 13 0 13 C-20 13 -38 11 -48 6 C-10 11 36 9 56 -5Z" fill="#e8d3b4" />
      </g>
    </g>
  );
}

// Hip, knee and ankle are separate groups so startMotion.js can make him walk.
function Leg() {
  return (
    <g className="hip">
      <g className="knee">
        <g className="ankle">
          <path d="M84 516 h24 v18 h-24z" fill="#d08d7e" />
          <path d="M82 531 H112 V546 H60 C60 536 72 536 82 531Z" fill="#1c2023" /><path d="M59 545 h54 v5 h-54z" fill={CREAM} />
        </g>
        <path d="M77.5 414 C77 455 78 492 79 526 H112 C113.5 492 115 455 116.5 414 C116 390 78 390 77.5 414Z" fill={TROUSERS.base} />
        <path d="M95 420 V520" stroke={TROUSERS.crease} strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M78 306 C77 345 77 385 77.5 414 C78 438 116 438 116.5 414 C118 392 119.5 375 120 355 V306Z" fill={TROUSERS.base} />
      <path d="M95 338 V424" stroke={TROUSERS.crease} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

// The face always stays hidden behind whatever is being held.
function Head() {
  return (
    <g>
      <path d="M105 118 V146 Q120 162 135 146 V118Z" fill={SKIN.shade} />
      <path d="M86 88 C78 84 75 92 78 101 C80 109 86 111 89 107Z M154 88 C162 84 165 92 162 101 C160 109 154 111 151 107Z" fill={SKIN.shade} />
      <path d="M87 60 H153 V98 C153 121 138 137 120 137 C102 137 87 121 87 98Z" fill={SKIN.base} />
      <path d="M141 60 H153 V98 C153 121 138 137 120 137 C134 128 142 116 142 98Z" fill={SKIN.shade} opacity=".55" />
      <path d="M85 50 H155 V90 Q150 88 149 78 Q147 67 138 65 H102 Q93 67 91 78 Q90 88 85 90Z" fill="#1b1620" />
    </g>
  );
}

function Body() {
  return (
    <g>
      <g transform="translate(240 0) scale(-1 1)"><Leg /></g>
      <Leg />
      <path d="M75 304 H165 L163 336 C150 346 134 346 120 338 C106 346 90 346 77 336Z" fill={TROUSERS.base} />
      <path d="M120 312 V336" stroke={TROUSERS.dark} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M101 142 C88 145 76 149 70 157 C62 167 62 182 63 200 C65 235 70 270 74 303 H166 C170 270 175 235 177 200 C178 182 178 167 170 157 C164 149 152 145 139 142 L120 160Z" fill={SHIRT.base} />
      <path d="M156 206 C155 240 152 272 147 303 H166 C170 270 175 235 177 200Z" fill={SHIRT.dark} />
      <path d="M112 160 H128 V303 H112Z" fill={SHIRT.light} /><path d="M128 170 V303 M84 300 q1 -12 -3 -22 M97 301 q1 -8 -2 -15 M140 301 q-1 -8 2 -15" fill="none" stroke={SHIRT.dark} strokeWidth="2" strokeLinecap="round" />
      {[196, 228, 260, 290].map((y) => <circle key={y} cx="120" cy={y} r="2.6" fill={BUTTON} />)}
      <path d="M142 204 h24 v20 l-12 7 -12 -7z" fill={SHIRT.light} stroke={SHIRT.edge} strokeWidth="1.6" strokeLinejoin="round" /><path d="M142 210 h24" stroke={SHIRT.edge} strokeWidth="1.4" />
      <path d="M73.5 300 H166.5 V314 H73.5Z" fill="#2b2d42" /><rect x="110" y="299" width="20" height="16" rx="2.5" fill="#e2cc8d" /><rect x="114.5" y="303" width="11" height="8" rx="1" fill="#2b2d42" />
      <Head />
      <path d="M100 141 C104 156 112 168 120 177 C128 168 136 156 140 141 Q120 160 100 141Z" fill={SKIN.base} /><path d="M100 141 Q120 172 140 141 L135 151 Q120 166 105 151Z" fill={SKIN.shade} />
      <path d="M99 138 C103 152 111 166 120 177 L103 186 L87 151Z M141 138 C137 152 129 166 120 177 L137 186 L153 151Z" fill={SHIRT.cuff} stroke={SHIRT.edge} strokeWidth="1.8" strokeLinejoin="round" />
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
  const [cx, cy] = p(1 - 34 / reach);
  const tube = { d: `M79 172 Q56 206 ${ex} ${ey} L${cx.toFixed(1)} ${cy.toFixed(1)}`, fill: "none", strokeLinejoin: "round" };
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${angle.toFixed(1)})`}>
        <path d="M-36 -11 H-10 V11 H-36Z" fill={SKIN.base} />
      </g>
      <circle cx="79" cy="172" r="16" fill={SHIRT.light} />
      <path {...tube} stroke={SHIRT.edge} strokeWidth="35.6" />
      <path {...tube} stroke={SHIRT.light} strokeWidth="32" />
      <path d={`M${ex + 9} ${ey - 26} q-8 9 -19 9 M${ex + 12} ${ey - 14} q-10 9 -20 7`} fill="none" stroke={SHIRT.dark} strokeWidth="3" strokeLinecap="round" />
      <g transform={`translate(${x} ${y}) rotate(${angle.toFixed(1)})`}>
        <rect x="-46" y="-18.5" width="17" height="37" rx="4" fill={SHIRT.cuff} stroke={SHIRT.edge} strokeWidth="1.8" /><circle cx="-37.5" cy="9" r="2.2" fill={BUTTON} />
      </g>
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
  const [left, right, y, hat] = grips[prop];
  return (
    <g>
      <Body />
      <BentArm to={left} />
      <g transform={mirror}><BentArm to={flip(right)} /></g>
      <Hat y={hat} />
      <g transform={`translate(120 ${y})`}>{prop === "card" ? <Card name={name} role={role} /> : props[prop]}</g>
      <g transform={`translate(${left.join(" ")})`}><GripHand /></g>
      <g transform={`translate(${right.join(" ")}) scale(-1 1)`}><GripHand /></g>
    </g>
  );
}

export function Figure({ prop, name, role, crop = false }) {
  return (
    <svg className="figure" viewBox={crop ? "20 -30 200 285" : "0 0 240 560"} aria-hidden="true">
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
  tv: [1, -9, 222, [44, -47], [358, 190]],
  orb: [1, 20, 236, [44, -45], [354, 74]],
  lens: [1, 50, 214, [12, -84], [234, -34]],
};
const carried = ["laptop", "robot", "tv", "orb"];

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
  const order = ["fan", "lens", "robot", "orb", "laptop", "tv"];
  return (
    <div className="many" role="img" aria-label={`Illustration of ${name} in a bowler hat and silver shirt and trousers, face hidden behind a name board, with six extra arms holding objects for ${team.map((t) => t.title.toLowerCase()).join(", ")}`}>
      {Object.keys(arms).map((p) => <ExtraArm key={p} prop={p} order={order.indexOf(p)} />)}
      <svg viewBox="-460 -90 920 650" aria-hidden="true">
        <g transform="translate(-120 0)"><Person prop="card" name={name} role={role} /></g>
        <g className="labels">
          {team.map(({ title, prop }) => <text key={title} data-prop={prop} x={arms[prop][4][0]} y={arms[prop][4][1]} textAnchor={arms[prop][0] < 0 ? "end" : "start"}>{title}</text>)}
        </g>
      </svg>
    </div>
  );
}
