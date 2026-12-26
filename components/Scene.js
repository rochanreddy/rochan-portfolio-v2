// The hero is plain, with two small code windows and a few tags.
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
      <Editor /><Terminal />
    </div>
  );
}
