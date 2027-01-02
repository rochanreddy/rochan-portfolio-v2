// Each hand is drawn once, for one side, and mirrored where it is used.
// Change the skin tone here and it updates everywhere.
export const SKIN = { base: "#b5714a", shade: "#99593a", palm: "#c98a64", line: "#8f5032" };
// The outfit. Cream jacket with ink contour lines and pink cuffs, wide blue trousers.
export const JACKET = { base: "#fffaf0", fold: "#efe8da", line: "#171717", cuff: "#ff4bb2" };
export const TROUSERS = { base: "#3784f4", dark: "#1f68d6", fold: "#171717" };
const seam = { fill: "none", stroke: SKIN.line, strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" };

function Finger({ d, width, fill = SKIN.base }) {
  const s = { d, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };
  return <><path {...s} stroke={SKIN.line} strokeWidth={width + 2.4} /><path {...s} stroke={fill} strokeWidth={width} /></>;
}

// Fingers curled over the edge of an object, fingertips to +x. With `thumb`, a fist around a handle.
export function GripHand({ thumb = false }) {
  return (
    <g>
      {thumb && <Finger d="M-9 -13 C-10 -22 -6 -29 -3 -36" width={10} />}
      <path d="M-15 33 C-24 24 -28 8 -25 -6 C-23 -17 -15 -25 -4 -25 L6 -22 L6 22 C4 30 -4 35 -15 33Z" style={{ fill: SKIN.base }} {...seam} />
      <Finger d="M-6 18 Q3 20 9 18.5" width={9} />
      <Finger d="M-6 8 Q6 10.5 14 8.5" width={10.5} />
      <Finger d="M-6 -3.5 Q8 -3 17 -4" width={11} />
      <Finger d="M-6 -15 Q5 -17 14 -15.5" width={10.5} />
      <path d="M-15 32 C-23 23 -27 8 -24 -6 C-22 -16 -15 -23.5 -5 -24 C-1 -23 -2 -20 -4 -18 C-2 -14 -2 -11 -4 -9 C-2 -5 -2 -1 -4 2 C-2 6 -2 10 -4 13 C-2 17 -3 21 -5 23 C-5 28 -9 32 -15 32Z" fill={SKIN.base} />
      <path d="M-15 32 C-21 25 -25 16 -25 6 C-20 18 -12 24 -5 23.5 C-5 28 -9 32 -15 32Z" fill={SKIN.shade} />
    </g>
  );
}

// Palm up, carrying something. Wrist at the origin, fingertips to +x, palm surface near y = -6.
export function TrayHand() {
  return (
    <g>
      <Finger d="M12 -4 C16 -12 21 -17 28 -20" width={9} />
      <Finger d="M28 11 Q46 17 60 13" width={8} />
      <Finger d="M30 7 Q52 13 70 6.5" width={8.5} />
      <path d="M-10 -11 C2 -12 12 -9 24 -7 C40 -4.5 56 -4 71 -9 C79 -12 84 -5 77 -0.5 C66 6 52 8 41 8.5 C32 16 16 18 5 14 C-1 12 -5 11 -10 11" style={{ fill: SKIN.base }} {...seam} />
      <path d="M-10 3 C4 4 20 11 41 8.5 C32 16 16 18 5 14 C-1 12 -5 11 -10 11Z" fill={SKIN.shade} />
      <path d="M41 8.5 C46 7 50 5 53 2.5" {...seam} />
    </g>
  );
}

// Offered for a handshake. Wrist at the origin, fingertips to +x, thumb up.
export function OpenHand() {
  return (
    <g>
      <Finger d="M40 20 Q58 27 73 28" width={12} fill={SKIN.palm} />
      <Finger d="M42 10 Q66 14 87 13" width={13} fill={SKIN.palm} />
      <Finger d="M42 -1 Q68 -2 93 -3" width={13.5} fill={SKIN.palm} />
      <Finger d="M40 -12 Q62 -17 85 -20" width={13} fill={SKIN.palm} />
      <path d="M-8 -14 C2 -16 6 -20 12 -28 C18 -37 28 -48 37 -52 C46 -55 51 -46 45 -39 C38 -31 35 -25 38 -18 C45 -17 48 -14 48 -8 C50 4 50 14 46 24 C38 32 22 30 10 24 C4 21 -2 17 -8 15" style={{ fill: SKIN.palm }} {...seam} />
      <path d="M-8 8 C4 12 16 21 30 22 C38 23 44 22 46 21 C40 32 22 30 10 24 C4 21 -2 17 -8 15Z" fill={SKIN.shade} />
      <rect x="39" y="-17" width="12" height="38" rx="6" fill={SKIN.palm} />
      <path d="M38 -18 C31 -14 26 -7 24 2 M12 -8 C20 0 24 8 24 16" {...seam} />
      <path d="M50 -9 h7 M51 3 h7 M50 15 h7" {...seam} />
    </g>
  );
}

// A sleeve along +x, cuff included. The hand starts at x = length.
export function Sleeve({ length }) {
  const e = length - 34;
  const line = { fill: "none", stroke: JACKET.line, strokeWidth: 3.4, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <g>
      <path d={`M${e} -12 L${length + 4} -11 V11 L${e} 12Z`} fill={SKIN.base} />
      <path d={`M${e - 14} -17 H${e + 14} V17 H${e - 14}Z`} fill={JACKET.cuff} />
      <path d={`M0 -31 C${e * 0.4} -34 ${e * 0.75} -32 ${e - 4} -23 Q${e + 2} 0 ${e - 4} 23 C${e * 0.75} 33 ${e * 0.4} 34 0 31Z`} fill={JACKET.base} />
      <path d={`M0 -31 C${e * 0.4} -34 ${e * 0.75} -32 ${e - 4} -23 Q${e + 2} 0 ${e - 4} 23 C${e * 0.75} 33 ${e * 0.4} 34 0 31`} {...line} />
      <path d={`M${e * 0.42} 30 q-3 -16 12 -26 M${e * 0.74} -27 q-2 12 8 19`} {...line} />
    </g>
  );
}

// Holding the bottom corner of a project board: thumb on the frame, fingers behind it.
export function HoldingHand({ side }) {
  return (
    <svg className="holder" data-side={side} viewBox="0 0 120 260" aria-hidden="true">
      <g transform={side === "right" ? "translate(120 0) scale(-1 1)" : undefined}>
        <path d="M46 194 C28 176 18 158 17 140 C11 135 11 126 16 122 C10 117 11 107 16 104 C11 98 13 88 21 86 C31 83 39 88 39 96 L39 142 L60 160 L60 194Z" style={{ fill: SKIN.base }} {...seam} />
        <path d="M17 140 q8 3 15 0 M16 122 q9 3 16 0 M16 104 q9 3 16 0" {...seam} />
        <path d="M36 200 C35 180 38 162 45 149 C52 135 63 121 73 113 C82 106 92 113 87 123 C80 136 76 148 77 163 C78 178 79 188 79 200Z" style={{ fill: SKIN.base }} {...seam} />
        <path d="M87 123 C80 136 76 148 77 163 C78 178 79 188 79 200 H66 C68 176 66 150 87 123Z" fill={SKIN.shade} />
        <path d="M74 116 q7 1 8 7" {...seam} />
        <path d="M31 196 H85 V222 H31Z" fill={JACKET.cuff} />
        <path d="M25 218 Q58 210 91 218 L104 300 H12Z" fill={JACKET.base} /><path d="M12 300 L25 218 Q58 210 91 218 L104 300 M70 250 q-12 12 -8 34" fill="none" stroke={JACKET.line} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
