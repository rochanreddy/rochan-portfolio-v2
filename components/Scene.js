// The hero backdrop: a papered room. The wallpaper is a deco scallop with the team's own objects in it.
const WALL = "#d3c5b1", LINE = "#c3b299", SHAPE = "#c8b9a2", PALE = "#dfd4c3";
const R = 70; // radius of one scallop

// Each object fits a box of about 56 around 0,0.
const motifs = [
  <g key="fan">
    <path d="M0 22 L-31 -6 A42 42 0 0 1 31 -6Z" fill={SHAPE} />
    <path d="M0 22 L-19 -15 M0 22 L-7 -20 M0 22 L7 -20 M0 22 L19 -15" stroke={WALL} strokeWidth="2" />
    <circle cx="0" cy="21" r="4" fill={SHAPE} />
  </g>,
  <g key="laptop">
    <path d="M-25 -18 H25 V14 H-25Z M-31 17 H31 V22 H-31Z" fill={SHAPE} /><circle cx="0" cy="-2" r="4.5" fill={WALL} />
  </g>,
  <g key="robot">
    <path d="M-2 -28 H2 V-19 H-2Z M-19 -19 H19 V7 H-19Z M-25 -11 H-21 V0 H-25Z M21 -11 H25 V0 H21Z M-13 10 H13 V24 H-13Z" fill={SHAPE} />
    <path d="M-13 -12 H13 V-3 H-13Z M-7 1 H7 V3.5 H-7Z" fill={WALL} /><circle cx="0" cy="-29" r="4" fill={SHAPE} />
  </g>,
  <g key="lens">
    <circle cx="0" cy="-9" r="17" fill="none" stroke={SHAPE} strokeWidth="6" /><path d="M-3.5 11 H3.5 V29 H-3.5Z" fill={SHAPE} />
    <path d="M-9 -11 A10 10 0 0 1 0 -19" fill="none" stroke={SHAPE} strokeWidth="3" strokeLinecap="round" />
  </g>,
  <g key="orb">
    <circle cx="0" cy="-5" r="22" fill={SHAPE} /><path d="M-15 19 H15 V25 H-15Z" fill={SHAPE} />
    <path d="M0 -17 L3 -8 L12 -5 L3 -2 L0 7 L-3 -2 L-12 -5 L-3 -8Z" fill={WALL} />
  </g>,
  <g key="hat">
    <path d="M-20 9 C-21 -13 -14 -23 0 -23 C14 -23 21 -13 20 9Z" fill={SHAPE} /><path d="M-20.5 -1 Q0 5 20.5 -1 V6 Q0 12 -20.5 6Z" fill={WALL} />
    <path d="M-34 6 C-28 13 -14 14 0 14 C14 14 28 13 34 6 C36 16 18 21 0 21 C-18 21 -36 16 -34 6Z" fill={SHAPE} />
  </g>,
];

function Wallpaper() {
  // Rows are painted top to bottom, so each one tucks under the next.
  const lobes = [-1, 0, 1, 2, 3].flatMap((row) => [0, 1, 2, 3].map((n) => {
    const odd = row % 2 !== 0;
    return { row, n, x: (odd ? 0 : R) + n * 2 * R, y: row * R, motif: motifs[(n % 3) + (odd ? 3 : 0)] };
  }));
  return (
    <svg className="paper">
      <defs>
        <pattern id="scallops" width={6 * R} height={2 * R} patternUnits="userSpaceOnUse">
          {lobes.map(({ row, n, x, y, motif }) => (
            <g key={`${row}.${n}`} transform={`translate(${x} ${y})`}>
              <circle r={R} fill={WALL} stroke={LINE} strokeWidth="2" />
              <circle r={R - 7} fill="none" stroke={PALE} strokeWidth="1.5" />
              <g transform="translate(0 -13)">{motif}</g>
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#scallops)" />
    </svg>
  );
}

// Two little screens on cords. One writes some code, the other keeps shipping it.
const Editor = () => (
  <div className="screen-box" data-side="left">
    <p><b>const</b> team = [</p>
    <p>{"  "}<i>"Rochan"</i>,</p>
    <p>];</p>
    <p><u>hire</u>(team);<span className="caret" /></p>
  </div>
);
const Terminal = () => (
  <div className="screen-box" data-side="right">
    <p><u>$</u> git push</p>
    <p className="bar-line"><span /></p>
    <p className="done"><i>✓</i> build passed</p>
    <p className="done"><i>✓</i> live<span className="caret" /></p>
  </div>
);

// Small code tags that float between the team.
export const Tags = () => (
  <div className="tags" aria-hidden="true">{["</>", "{ }", "npm i", "200 OK"].map((t) => <span key={t}><b>{t}</b></span>)}</div>
);

// [angle, length, shade]
const fronds = [[-62, 0.72, 1], [60, 0.76, 1], [-40, 0.98, 0], [42, 0.92, 1], [-20, 1.12, 1], [21, 1.16, 0], [0, 1.26, 0]];
const Plant = ({ side }) => (
  <svg className="plant" data-side={side} viewBox="0 0 240 380">
    {fronds.map(([angle, size, dark]) => (
      <g key={angle} transform={`translate(120 282) rotate(${angle}) scale(${size})`}>
        <path d="M0 0 C-10 -50 -34 -96 -27 -146 C-24 -174 -10 -196 0 -212 C10 -196 24 -174 27 -146 C34 -96 10 -50 0 0Z" fill={dark ? "#728c79" : "#86a08d"} />
        <path d="M0 0 C10 -50 34 -96 27 -146 C24 -174 10 -196 0 -212Z" fill={dark ? "#637c6a" : "#768f7d"} />
        <path d="M0 -20 V-190" stroke="#a9b9ab" strokeWidth="2" />
      </g>
    ))}
    <path d="M66 276 H174 V298 H166 L156 380 H84 L74 298 H66Z" fill="#d08d7e" />
    <path d="M142 276 H174 V298 H166 L156 380 H130Z" fill="#ac6c5e" /><path d="M66 298 H174 V303 H66Z" fill="#ac6c5e" opacity=".6" />
  </svg>
);

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <Wallpaper />
      <div className="glow" />
      <div className="panels">{[0, 1, 2, 3, 4, 5, 6].map((i) => <i key={i} />)}</div>
      <div className="floor"><i /></div>
      <Editor /><Terminal />
      <Plant side="left" /><Plant side="right" />
    </div>
  );
}
