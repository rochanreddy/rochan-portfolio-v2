// The hero backdrop: a dotted canvas, a pair of giant braces around the team, and branches that merge into one person.

// Each branch runs from the edge of the page to the middle: [path, commit dots along it]
const branches = [
  ["M-40 250 H300 C520 250 560 470 800 470", [[330, 251], [566, 372]]],
  ["M-40 470 H800", [[250, 470], [450, 470], [640, 470]]],
  ["M-40 690 H220 C470 690 540 470 800 470", [[110, 690], [270, 687], [521, 580]]],
];

function Branches() {
  return (
    <svg className="branches" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      {["left", "right"].map((side) => (
        <g key={side} transform={side === "right" ? "translate(1600 0) scale(-1 1)" : undefined}>
          {branches.map(([d, commits], i) => (
            <g key={d} style={{ "--i": i }}>
              <path d={d} pathLength="1" />
              {commits.map(([x, y]) => <circle key={x} cx={x} cy={y} r="13" />)}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

const Brace = ({ side }) => (
  <svg className="brace" data-side={side} viewBox="0 0 200 600">
    <path d="M182 26 H150 C108 26 92 50 92 92 V222 C92 268 70 292 26 300 C70 308 92 332 92 378 V508 C92 550 108 574 150 574 H182" />
  </svg>
);

// Two little windows. One writes some code, the other keeps shipping it.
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

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <Branches />
      <Brace side="left" /><Brace side="right" />
      <div className="glow" />
      <Editor /><Terminal />
    </div>
  );
}
