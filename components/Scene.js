// The hero backdrop: a quiet city in tones of the hero colour, cut from the same blocks as the edges between sections.
const FAR = "#c9baa4", NEAR = "#beae96", LIGHT = "#dfd4c3";
const LIT = ["#cbc8d3", "#a9b9ab", "#e6c9a8"]; // a few windows wear the site's own colours

// [left, width, height, window columns]
const far = [[0, 130, 210], [130, 90, 320], [220, 150, 250], [400, 110, 370], [510, 130, 280], [680, 90, 330], [770, 120, 400], [890, 110, 290], [1030, 120, 350], [1150, 140, 260], [1310, 100, 380], [1410, 190, 230]];
const near = [[0, 90, 170, 2], [90, 140, 110, 0], [230, 120, 220, 3], [350, 130, 130, 0], [480, 100, 190, 2], [580, 150, 95, 0], [870, 140, 105, 0], [1010, 110, 200, 3], [1120, 140, 125, 0], [1260, 120, 235, 3], [1380, 120, 120, 0], [1500, 100, 180, 2]];

const windows = near.flatMap(([x, w, h, columns], b) => {
  const gap = w / (columns + 1);
  return Array.from({ length: columns * Math.floor((h - 40) / 34) }, (_, i) => {
    const column = i % columns, row = Math.floor(i / columns);
    const pick = (b * 5 + i * 7) % 11;
    return { x: x + gap * (column + 1) - 7, y: 400 - h + 24 + row * 34, fill: LIT[pick] || LIGHT, dim: pick > 7 };
  });
});

const Cloud = ({ id }) => (
  <svg className="cloud" data-id={id} viewBox="0 0 200 60">
    <path d="M0 40 H34 V20 H72 V0 H128 V26 H168 V40 H200 V60 H0Z" fill={LIGHT} />
  </svg>
);

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="sun" />
      <Cloud id="1" /><Cloud id="2" /><Cloud id="3" />
      <svg className="city" data-depth="far" viewBox="0 0 1600 400">
        {far.map(([x, w, h]) => <rect key={x} x={x} y={400 - h} width={w + 1} height={h} fill={FAR} />)}
        {/* Aerial, water tank and crane */}
        <path d="M452 30 V-26 M440 -8 H464 M444 -18 H460" stroke={FAR} strokeWidth="5" fill="none" />
        <path d="M1182 140 V116 H1176 V84 L1200 68 L1224 84 V116 H1218 V140 H1212 V116 H1188 V140Z" fill={FAR} />
        <path d="M262 150 V22 M232 40 H366 M262 22 L232 40 M262 22 L340 40 M346 40 V78" stroke={FAR} strokeWidth="6" fill="none" />
        <path d="M335 78 h22 v16 h-22z" fill={FAR} />
      </svg>
      <svg className="city" data-depth="near" viewBox="0 0 1600 400">
        {near.map(([x, w, h]) => <rect key={x} x={x} y={400 - h} width={w + 1} height={h} fill={NEAR} />)}
        {windows.map((w) => <rect key={`${w.x}-${w.y}`} x={w.x} y={w.y} width="14" height="18" fill={w.fill} opacity={w.dim ? 0.35 : 0.8} />)}
      </svg>
      <div className="ground" />
    </div>
  );
}
