// The project screens the hands hold up. All drawn in a 480 x 330 frame, in each product's own colours.
const INK = "#1c2023";
const NAVY = "#26235a";
const IRIS = "#5a50ab";
const VIOLET = "#8f78e0";

// The menler wordmark: a green dot by the r and a line underneath.
function MenlerMark({ x, y, fill }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <text className="mark" fill={fill} textLength="56" lengthAdjust="spacingAndGlyphs">menler</text>
      <circle cx="58" cy="-12" r="2.4" fill="#4a9a7c" /><path d="M0 6 H48" stroke={IRIS} strokeWidth="1.6" />
    </g>
  );
}

function Menler() {
  const [cx, cy, r] = [364, 180, 84];
  return (
    <>
      <rect width="480" height="330" fill={NAVY} />
      <g fill="none" stroke="#fff" strokeOpacity=".09"><circle cx="440" cy="84" r="62" /><circle cx="440" cy="84" r="112" /><circle cx="440" cy="84" r="166" /></g>
      <rect width="480" height="38" fill="#fff" /><MenlerMark x={18} y={24} fill={NAVY} />
      <path d="M196 20 h34 M246 20 h44 M306 20 h28" stroke="#a9a6b8" strokeWidth="4" strokeLinecap="round" />
      <rect x="388" y="9" width="74" height="21" rx="10.5" fill={IRIS} /><text x="425" y="23" textAnchor="middle" className="xs b" fill="#fff">Apply now</text>
      <text x="20" y="86" className="xs b" fill="#aaa4dc" letterSpacing="1.2">MENLER FELLOWSHIP</text>
      <g fill="#f3f1fb"><text x="20" y="126" className="serif">Your turning</text><text x="20" y="160" className="serif">point <tspan fontStyle="italic" fill="#c9c3ef">in the</tspan></text><text x="20" y="194" className="serif" fontStyle="italic" fill="#c9c3ef">AI era.</text></g>
      <text x="20" y="222" className="s" fill="#d5d2e8">Learning that ships.</text>
      <rect x="20" y="244" width="126" height="30" rx="15" fill={IRIS} /><text x="83" y="263" textAnchor="middle" className="s b" fill="#fff">See the programs</text>
      <g fill="none" stroke="#a8a1e0" strokeWidth="1.3">
        <circle cx={cx} cy={cy} r={r} fill="#312d70" />
        {[20, 44, 66].map((w) => <ellipse key={w} cx={cx} cy={cy} rx={w} ry={r} />)}
        {[-62, -36, 36, 62].map((d) => { const w = Math.sqrt(r * r - d * d); return <ellipse key={d} cx={cx} cy={cy + d} rx={w.toFixed(1)} ry={(w * 0.13).toFixed(1)} />; })}
        <path d={`M${cx} ${cy - r} V${cy + r}`} />
      </g>
      <path d={`M${cx - 83} ${cy - 5} C${cx - 122} ${cy + 3} ${cx - 104} ${cy + 17} ${cx} ${cy + 17} C${cx + 104} ${cy + 17} ${cx + 122} ${cy + 3} ${cx + 83} ${cy - 5}`} fill="none" stroke="#f3f1fb" strokeWidth="3" strokeLinecap="round" />
      {[[cx, cy + 17, "Finance", 52], [cx - 74, cy + 12, "HR", 28], [cx + 74, cy + 12, "Product", 50]].map(([x, y, label, w]) => (
        <g key={label}><rect x={x - w / 2} y={y - 9} width={w} height="18" rx="9" fill="#fff" /><text x={x} y={y + 3.5} textAnchor="middle" className="xs b" fill={NAVY}>{label}</text></g>
      ))}
    </>
  );
}

const Tick = ({ x, y, on, idle = "#d9d6cf" }) => (
  <g transform={`translate(${x} ${y})`}><rect x="-7" y="-7" width="14" height="14" rx="4" fill={on ? "#4a9a7c" : "none"} stroke={on ? "#4a9a7c" : idle} strokeWidth="1.5" />{on && <path d="M-3.5 0 L-1 3 L4 -3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}</g>
);

function MenlerLms() {
  return (
    <>
      <rect width="480" height="330" fill="#f5f4f0" />
      <rect width="118" height="330" fill={NAVY} /><MenlerMark x={18} y={32} fill="#fff" />
      <rect x="10" y="56" width="98" height="26" rx="7" fill={IRIS} />
      {["Home", "Learning", "Grades", "Library", "Chat"].map((t, i) => (
        <g key={t} fill={i ? "#b5b1d8" : "#fff"}><rect x="20" y={64 + i * 32} width="10" height="10" rx={i % 2 ? 5 : 2.5} /><text x="38" y={73 + i * 32} className="s b">{t}</text></g>
      ))}
      <text x="138" y="36" className="m" fill={NAVY}>Welcome back</text>
      <rect x="138" y="54" width="204" height="118" rx="10" fill={IRIS} />
      <path d="M262 172 A58 58 0 0 1 342 108 V162 a10 10 0 0 1 -10 10Z" fill="#6b61b9" />
      <rect x="152" y="68" width="44" height="17" rx="8.5" fill="#fff" /><circle cx="162" cy="76.5" r="3" fill="#c26a5e" /><text x="169" y="80" className="xs b" fill={NAVY}>Live</text>
      <text x="152" y="110" className="m" fill="#fff">Today&apos;s class</text><text x="152" y="127" className="s" fill="#dedaf5">Build your first agent</text>
      <rect x="152" y="139" width="64" height="21" rx="10.5" fill="#fff" /><text x="184" y="153" textAnchor="middle" className="xs b" fill={NAVY}>Join class</text>
      <rect x="354" y="54" width="108" height="118" rx="10" fill="#fff" />
      <circle cx="408" cy="104" r="28" fill="none" stroke="#e6e3f3" strokeWidth="8" /><path d="M408 76 A28 28 0 1 1 381.4 95.3" fill="none" stroke={IRIS} strokeWidth="8" strokeLinecap="round" />
      <path d="M399 104 l6 7 l12 -14" fill="none" stroke={NAVY} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><text x="408" y="156" textAnchor="middle" className="s b" fill={NAVY}>Progress</text>
      <rect x="138" y="184" width="204" height="130" rx="10" fill="#fff" /><text x="152" y="206" className="s b" fill={NAVY}>Assignments</text>
      {["Prompt library", "Research brief", "Capstone project"].map((t, i) => (
        <g key={t}><path d={`M152 ${216 + i * 32} H328`} stroke="#eceaf0" strokeWidth="1.5" /><Tick x={160} y={232 + i * 32} on={i < 2} /><text x="176" y={236 + i * 32} className="s" fill={INK}>{t}</text></g>
      ))}
      <rect x="354" y="184" width="108" height="130" rx="10" fill="#e6e2f5" />
      <path d="M396 246 l-7 34 l19 -10 l19 10 l-7 -34z" fill="#3f8268" /><circle cx="408" cy="232" r="25" fill="#4a9a7c" /><circle cx="408" cy="232" r="17" fill="#f5f4f0" /><path d="M400 232 l6 6 l10 -12" fill="none" stroke="#3f8268" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="408" y="301" textAnchor="middle" className="s b" fill={NAVY}>Certificate</text>
    </>
  );
}

function Skeo() {
  const tile = { x: -25, y: -25, width: 50, height: 50, rx: 13, fill: "#f4f3f7" };
  const line = { fill: "none", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <>
      <rect width="480" height="330" fill="#17181c" />
      <rect x="16" y="12" width="448" height="34" rx="17" fill="#212228" stroke="#34353d" /><text x="32" y="35" className="mark" fill="#fff">skeo</text>
      <path d="M176 29 h26 M220 29 h40 M278 29 h30" stroke="#7c7d88" strokeWidth="4" strokeLinecap="round" />
      <rect x="380" y="17" width="78" height="24" rx="8" fill="#f4f3f7" /><text x="419" y="33" textAnchor="middle" className="xs b">Sign in</text>
      <g fill="#fff"><text x="20" y="118" className="l">Master the</text><text x="20" y="149" className="l">AI tools</text><text x="20" y="180" className="l" fill={VIOLET}>that matter!</text></g>
      <text x="20" y="208" className="s" fill="#a9aab4">Learn by doing. Build real</text><text x="20" y="224" className="s" fill="#a9aab4">proof of work.</text>
      <rect x="20" y="244" width="112" height="32" rx="8" fill="#f4f3f7" /><text x="76" y="264" textAnchor="middle" className="s b">Start learning</text>
      <circle cx="350" cy="190" r="96" fill="none" stroke="#4a4b56" strokeWidth="1.5" strokeDasharray="4 6" />
      <rect x="302" y="142" width="96" height="96" rx="14" fill="#2c2740" stroke="#4a4266" />
      <path d="M322 190 H350 M350 190 L376 168 M350 190 L376 212" stroke={VIOLET} strokeWidth="3" strokeLinecap="round" />
      <circle cx="322" cy="190" r="8" fill="#fff" /><rect x="341" y="181" width="18" height="18" rx="5" fill={VIOLET} /><circle cx="376" cy="168" r="7" fill="#7fae9b" /><circle cx="376" cy="212" r="7" fill="#cd8d78" />
      <g transform="translate(350 94) rotate(-4)"><rect {...tile} /><path d="M-13 0 H-3 M-3 0 L10 -9 M-3 0 L10 9" stroke="#b9637c" {...line} /><circle cx="-13" cy="0" r="4" fill="#b9637c" /><circle cx="11" cy="-9" r="4" fill="#b9637c" /><circle cx="11" cy="9" r="4" fill="#b9637c" /></g>
      <g transform="translate(441 160) rotate(6)"><rect {...tile} /><path d="M0 -13 V13 M-11.5 -6.5 L11.5 6.5 M-11.5 6.5 L11.5 -6.5" stroke="#c47d62" {...line} /></g>
      <g transform="translate(406 268) rotate(-6)"><rect {...tile} /><path d="M-12 -9 H12 V6 H-1 L-7 12 V6 H-12Z" stroke={INK} {...line} strokeWidth="3.5" /></g>
      <g transform="translate(294 268) rotate(6)"><rect {...tile} /><circle r="13" fill={INK} /><circle cx="5" cy="-4" r="2.6" fill="#fff" /></g>
      <g transform="translate(259 160) rotate(-6)"><rect {...tile} /><path d="M0 13 C-20 0 -13 -14 -4 -11 Q-1 -10 0 -6 Q1 -10 4 -11 C13 -14 20 0 0 13Z" fill="#a97fc0" /></g>
    </>
  );
}

function SkeoLms() {
  return (
    <>
      <rect width="480" height="330" fill="#d9d2ee" />
      <path d="M0 330 V250 Q90 190 190 250 T400 260 T480 230 V330Z" fill="#c9bfe6" />
      <text x="24" y="38" className="mark" fill={INK}>skeo</text>
      <g fill={INK} fontStyle="italic"><text x="24" y="118" className="serif">Build.</text><text x="24" y="156" className="serif">Learn.</text><text x="24" y="194" className="serif">Monetize.</text></g>
      <rect x="24" y="222" width="104" height="32" rx="9" fill={VIOLET} /><text x="76" y="242" textAnchor="middle" className="s b" fill="#fff">Keep going</text>
      <rect x="212" y="44" width="250" height="262" rx="14" fill="#b6a9dd" /><rect x="200" y="32" width="250" height="262" rx="14" fill="#1b1c22" />
      <text x="218" y="58" className="xs b" fill="#ab9aec" letterSpacing="1">FOUNDATIONS TRACK</text><text x="432" y="60" textAnchor="end" className="s b" fill="#fff">4<tspan fill="#7c7d88">/9</tspan></text>
      <text x="218" y="80" className="m" fill="#fff">AI fluency</text>
      <path d="M220 97 H430" stroke="#34353d" strokeWidth="6" strokeLinecap="round" /><path d="M220 97 H312" stroke={VIOLET} strokeWidth="6" strokeLinecap="round" />
      <rect x="212" y="146" width="226" height="88" rx="8" fill="#292a32" />
      {[["How AI works", 128, 1, 0], ["Working with Claude", 166, 0, 0], ["A clear brief", 192, 1, 1], ["Projects", 216, 0, 1], ["The creative layer", 256, 0, 0]].map(([t, y, on, sub]) => (
        <g key={t}><Tick x={228 + sub * 16} y={y} on={on} idle="#5d5e69" /><text x={244 + sub * 16} y={y + 4} className={sub ? "s" : "s b"} fill={sub && !on ? "#8b8c97" : "#fff"}>{t}</text></g>
      ))}
      <circle cx="222" cy="279" r="3.5" fill="#d0756b" /><text x="232" y="283" className="xs" fill="#a9aab4">Live masterclass on Thursday</text>
    </>
  );
}

const screens = { menler: <Menler />, menlerLms: <MenlerLms />, skeo: <Skeo />, skeoLms: <SkeoLms /> };

export default function Screen({ name, title }) {
  return <svg className="screen" viewBox="0 0 480 330" role="img" aria-label={`Illustrated screen from ${title}`}>{screens[name]}</svg>;
}
