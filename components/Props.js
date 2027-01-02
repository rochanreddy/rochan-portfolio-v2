// The five objects, drawn around (0, 0), about 100 units wide. No outlines: light comes from the top left.
const swatches = [["#ff5a45", "#e0402c"], ["#ff8a3c", "#e67222"], ["#ffc021", "#e6a500"], ["#b7dc3a", "#9cc01f"], ["#00c94d", "#00a840"], ["#1fc7b0", "#0aa893"], ["#008dff", "#0074d6"], ["#3784f4", "#1f68d6"], ["#9a7bff", "#7f5eea"], ["#ff4bb2", "#e22f97"]];
const at = (r, deg) => `${(r * Math.sin((deg * Math.PI) / 180)).toFixed(1)} ${(44 - r * Math.cos((deg * Math.PI) / 180)).toFixed(1)}`;
const slice = (r, a, b) => `M0 44 L${at(r, a)} A${r} ${r} 0 0 1 ${at(r, b)} Z`;

function Fan() {
  return (
    <g>
      {swatches.map(([light, dark], i) => {
        const a = -78 + i * 15.6;
        return (
          <g key={light}>
            <path d={slice(86, a, a + 15.8)} fill={light} />
            <path d={slice(62, a, a + 15.8)} fill="#fff" opacity=".28" />
            <path d={slice(42, a, a + 15.8)} fill="#fff" opacity=".34" />
            <path d={slice(86, a + 12.6, a + 15.8)} fill={dark} opacity=".75" />
          </g>
        );
      })}
      <circle cx="0" cy="44" r="13" fill="#fffaf0" /><circle cx="0" cy="44" r="4" fill="#171717" />
    </g>
  );
}

function Laptop() {
  return (
    <g>
      <rect x="-57" y="-39" width="114" height="80" rx="8" fill="#00913a" />
      <rect x="-57" y="-41" width="114" height="78" rx="8" fill="#00b646" />
      <path d="M-57 18 V-33 Q-57 -41 -49 -41 H26 L-46 37 H-49 Q-57 37 -57 29Z" fill="#00c94d" />
      <circle cx="0" cy="-2" r="9" fill="#fff" /><circle cx="0" cy="-2" r="4" fill="#00b646" />
    </g>
  );
}

function Robot() {
  return (
    <g>
      <rect x="-2" y="-62" width="4" height="14" fill="#14509f" /><circle cx="0" cy="-64" r="6" fill="#ffc021" />
      <rect x="-40" y="-36" width="80" height="14" rx="5" fill="#14509f" />
      <rect x="-32" y="-52" width="64" height="46" rx="10" fill="#5a9cf8" />
      <path d="M14 -52 H22 Q32 -52 32 -42 V-16 Q32 -6 22 -6 H14Z" fill="#2a72e0" />
      <rect x="-24" y="-43" width="48" height="19" rx="9.5" fill="#171717" />
      <circle cx="-11" cy="-33.5" r="5" fill="#ffffff" /><circle cx="11" cy="-33.5" r="5" fill="#ffffff" />
      <rect x="-13" y="-17" width="26" height="4" rx="2" fill="#14509f" />
      <rect x="-54" y="2" width="108" height="16" rx="8" fill="#2a72e0" />
      <rect x="-40" y="-3" width="80" height="50" rx="10" fill="#3784f4" />
      <path d="M20 -3 H30 Q40 -3 40 7 V37 Q40 47 30 47 H20Z" fill="#1f68d6" />
      <rect x="-25" y="7" width="50" height="22" rx="5" fill="#fffaf0" />
      <path d="M-18 21 L-9 13 L0 20 L16 12" fill="none" stroke="#171717" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-14" cy="38" r="4" fill="#ffc021" /><circle cx="0" cy="38" r="4" fill="#ff4bb2" /><circle cx="14" cy="38" r="4" fill="#ffc021" />
    </g>
  );
}

function Lens() {
  return (
    <g>
      <path d="M-6 42 H6 L8 98 Q8 104 0 104 Q-8 104 -8 98Z" fill="#171717" /><path d="M2 42 H6 L8 98 Q8 103 2 104Z" fill="#3a3a3a" />
      <circle r="50" fill="#ffc021" /><path d="M35 -35 A50 50 0 0 1 -35 35 L-28 28 A40 40 0 0 0 28 -28Z" fill="#e6a500" />
      <circle r="40" fill="#d5ecff" /><path d="M-28 28 A40 40 0 0 0 28 -28 Q26 18 -28 28Z" fill="#b0d8f7" />
      <path d="M-27 4 A28 28 0 0 1 0 -28" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><circle cx="-23" cy="16" r="3.5" fill="#fff" />
    </g>
  );
}

function Orb() {
  return (
    <g>
      <circle r="48" fill="#ff6f5c" />
      <path d="M-47 -8 A48 48 0 0 1 30 -37 Q-10 -36 -47 -8Z" fill="#ff9b8d" />
      <path d="M-47 8 Q-22 -8 2 6 T48 2 A48 48 0 0 1 -47 8Z" fill="#e84a36" />
      <path d="M-41 25 Q-6 8 42 23 A48 48 0 0 1 -41 25Z" fill="#b92f1f" />
      <path d="M-31 -14 Q-25 -33 -8 -37 Q-10 -20 -31 -14Z" fill="#fff" />
      <path d="M30 -10 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z M4 20 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#fff" />
    </g>
  );
}

export const props = { fan: <Fan />, laptop: <Laptop />, robot: <Robot />, lens: <Lens />, orb: <Orb /> };
