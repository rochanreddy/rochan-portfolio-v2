// The six objects, drawn around (0, 0), about 100 units wide. No outlines: light comes from the top left.
const swatches = [["#b67370", "#9f5e5a"], ["#d5957d", "#bb7c66"], ["#e2b381", "#cb9b6c"], ["#e2cc8d", "#cdb476"], ["#a9bf82", "#98af74"], ["#79b496", "#63997d"], ["#77acbf", "#6192a5"], ["#667bb0", "#506497"], ["#8675ad", "#6e5e94"], ["#c184a3", "#a76c8a"]];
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
      <circle cx="0" cy="44" r="13" fill="#fff4dc" /><circle cx="0" cy="44" r="4" fill="#1c2023" />
    </g>
  );
}

function Laptop() {
  return (
    <g>
      <rect x="-57" y="-39" width="114" height="80" rx="8" fill="#1f2641" />
      <rect x="-57" y="-41" width="114" height="78" rx="8" fill="#38436f" />
      <path d="M-57 18 V-33 Q-57 -41 -49 -41 H26 L-46 37 H-49 Q-57 37 -57 29Z" fill="#4b5788" />
      <circle cx="0" cy="-2" r="9" fill="#fff" /><circle cx="0" cy="-2" r="4" fill="#d08d7e" />
    </g>
  );
}

function Robot() {
  return (
    <g>
      <rect x="-2" y="-62" width="4" height="14" fill="#8b4e43" /><circle cx="0" cy="-64" r="6" fill="#e2cc8d" />
      <rect x="-40" y="-36" width="80" height="14" rx="5" fill="#8b4e43" />
      <rect x="-32" y="-52" width="64" height="46" rx="10" fill="#d79484" />
      <path d="M14 -52 H22 Q32 -52 32 -42 V-16 Q32 -6 22 -6 H14Z" fill="#b47365" />
      <rect x="-24" y="-43" width="48" height="19" rx="9.5" fill="#1c2023" />
      <circle cx="-11" cy="-33.5" r="5" fill="#ece0bd" /><circle cx="11" cy="-33.5" r="5" fill="#ece0bd" />
      <rect x="-13" y="-17" width="26" height="4" rx="2" fill="#8b4e43" />
      <rect x="-54" y="2" width="108" height="16" rx="8" fill="#b47365" />
      <rect x="-40" y="-3" width="80" height="50" rx="10" fill="#c17f71" />
      <path d="M20 -3 H30 Q40 -3 40 7 V37 Q40 47 30 47 H20Z" fill="#a36457" />
      <rect x="-25" y="7" width="50" height="22" rx="5" fill="#fff4dc" />
      <path d="M-18 21 L-9 13 L0 20 L16 12" fill="none" stroke="#38436f" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-14" cy="38" r="4" fill="#e2cc8d" /><circle cx="0" cy="38" r="4" fill="#a2cdbc" /><circle cx="14" cy="38" r="4" fill="#e2cc8d" />
    </g>
  );
}

function Lens() {
  return (
    <g>
      <path d="M-6 42 H6 L8 98 Q8 104 0 104 Q-8 104 -8 98Z" fill="#d08d7e" /><path d="M2 42 H6 L8 98 Q8 103 2 104Z" fill="#a7685a" />
      <circle r="50" fill="#e2cc8d" /><path d="M35 -35 A50 50 0 0 1 -35 35 L-28 28 A40 40 0 0 0 28 -28Z" fill="#caad73" />
      <circle r="40" fill="#bfeaf0" /><path d="M-28 28 A40 40 0 0 0 28 -28 Q26 18 -28 28Z" fill="#a3c4ca" />
      <path d="M-27 4 A28 28 0 0 1 0 -28" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><circle cx="-23" cy="16" r="3.5" fill="#fff" />
    </g>
  );
}

function Orb() {
  return (
    <g>
      <circle r="48" fill="#a296cd" />
      <path d="M-47 -8 A48 48 0 0 1 30 -37 Q-10 -36 -47 -8Z" fill="#beb5dc" />
      <path d="M-47 8 Q-22 -8 2 6 T48 2 A48 48 0 0 1 -47 8Z" fill="#6d669d" />
      <path d="M-41 25 Q-6 8 42 23 A48 48 0 0 1 -41 25Z" fill="#474478" />
      <path d="M-31 -14 Q-25 -33 -8 -37 Q-10 -20 -31 -14Z" fill="#fff" />
      <path d="M30 -10 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z M4 20 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#fff" />
    </g>
  );
}

function Tv() {
  return (
    <g>
      <path d="M-4 -40 L-24 -62 M4 -40 L26 -66" stroke="#1c2023" strokeWidth="4" strokeLinecap="round" />
      <circle cx="-24" cy="-62" r="4" fill="#d08d7e" /><circle cx="26" cy="-66" r="4" fill="#d08d7e" />
      <path d="M-40 38 h12 l-5 12 h-8z M40 38 h-12 l5 12 h8z" fill="#7b6046" />
      <rect x="-59" y="-41" width="118" height="83" rx="13" fill="#b4926c" /><rect x="-59" y="-41" width="118" height="78" rx="13" fill="#d1b185" />
      <rect x="-49" y="-32" width="74" height="61" rx="15" fill="#1c2023" /><rect x="-44" y="-27" width="64" height="51" rx="12" fill="#4b6b72" />
      <path d="M-44 10 V-15 Q-44 -27 -32 -27 H-4Z" fill="#6d9298" /><path d="M-18 -11 L4 -1 L-18 10Z" fill="#fff4dc" />
      <circle cx="42" cy="-20" r="7" fill="#fff4dc" /><path d="M42 -20 V-26" stroke="#7b6046" strokeWidth="3" strokeLinecap="round" /><circle cx="42" cy="0" r="5" fill="#d08d7e" />
      <path d="M36 14 h12 M36 21 h12" stroke="#967655" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export const props = { fan: <Fan />, laptop: <Laptop />, robot: <Robot />, lens: <Lens />, orb: <Orb />, tv: <Tv /> };
