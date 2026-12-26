// The six project screens the hands hold up. All drawn in a 480 x 330 frame.
const INK = "#1c2023";

function Ferry() {
  return (
    <>
      <rect width="480" height="330" fill="#53797d" />
      <circle cx="392" cy="66" r="34" fill="#e7d2b4" />
      <path d="M0 108 L70 74 L120 98 L190 62 L262 104 L340 82 L480 112 V140 H0Z" fill="#3d5b60" />
      <path d="M0 122 H480 V330 H0Z" fill="#679396" />
      {[150, 178, 206, 234, 262, 290].map((y, i) => (
        <path key={y} d={`M${-30 + i * 17} ${y} q15 -9 30 0 t30 0 M${230 + i * 23} ${y + 8} q15 -9 30 0 t30 0`} fill="none" stroke="#bfe6e0" strokeWidth="3" strokeLinecap="round" />
      ))}
      <path d="M260 214 Q330 226 480 208 V240 Q340 246 260 214Z" fill="#eafaf5" />
      <g>
        <path d="M352 112 h20 v30 h-20z" fill="#ca8c72" />
        <path d="M306 142 h104 v26 h-104z" fill="#fff" />
        <path d="M282 168 h150 v24 h-150z" fill="#fff6e0" />
        <path d="M252 192 H452 L434 226 H282Z" fill="#b37269" />
        <path d="M318 155 h.1 M340 155 h.1 M362 155 h.1 M384 155 h.1 M300 180 h.1 M326 180 h.1 M352 180 h.1 M378 180 h.1 M404 180 h.1" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M362 112 h10 v30 h-10z" fill="#a86a57" /><path d="M252 192 H452 L446 204 H261Z" fill="#94564d" />
      </g>
      <g fill="#fff"><text x="20" y="28" className="s b">tidewright</text><text x="20" y="84" className="xl">Next boat,</text><text x="20" y="120" className="xl">14:20.</text><text x="20" y="144" className="s">Calm crossing. 25 minutes.</text></g>
      <rect x="20" y="226" width="206" height="90" rx="6" fill="#fff" />
      {[["14:20", "Kelda to Irish", "Board now"], ["15:35", "Irish to Kelda", "42 spaces"], ["16:50", "Kelda to Irish", "18 spaces"]].map(([a, b, c], i) => (
        <g key={a} fill={INK}><text x="32" y={250 + i * 26} className="s b">{a}</text><text x="78" y={250 + i * 26} className="s">{b}</text><text x="214" y={250 + i * 26} textAnchor="end" className="s b" fill={i ? INK : "#a8685b"}>{c}</text></g>
      ))}
    </>
  );
}

const beds = ["#64835a", "#9bb77e", "#92715a", "#47654b", "#beca93"];
function Plots() {
  return (
    <>
      <rect width="480" height="330" fill="#d8f0fa" />
      <text x="20" y="28" className="s b">Plotwise</text>
      <text x="20" y="96" className="l">A patch</text><text x="20" y="126" className="l">of your</text><text x="20" y="156" className="l">own.</text>
      <text x="20" y="184" className="s">7 free plots at Millfield Lane.</text>
      <rect x="20" y="200" width="88" height="28" rx="14" fill="#2f4534" /><text x="64" y="218" textAnchor="middle" className="s b" fill="#fff">Join the list</text>
      <rect x="196" y="16" width="268" height="298" rx="10" fill="#d2c6ac" />
      {Array.from({ length: 56 }, (_, i) => {
        const x = 206 + (i % 7) * 36 + (i % 7 > 3 ? 6 : 0);
        const y = 27 + Math.floor(i / 7) * 35;
        const free = [3, 12, 22, 31, 33, 47, 50].includes(i);
        const kind = (i * 7 + Math.floor(i / 3)) % 5;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect width="31" height="30" rx="3" fill={free ? "#cf8d7c" : beds[kind]} />
            {free ? <text x="15.5" y="19" textAnchor="middle" className="xs b" fill="#fff">Free</text>
              : kind % 2 ? <path d="M6 8 h.1 M15 8 h.1 M24 8 h.1 M6 21 h.1 M15 21 h.1 M24 21 h.1" stroke="#f7f3c8" strokeWidth="6" strokeLinecap="round" />
              : <path d="M7 5 V25 M15.5 5 V25 M24 5 V25" stroke={INK} strokeOpacity=".3" strokeWidth="3" />}
          </g>
        );
      })}
    </>
  );
}

function Type() {
  return (
    <>
      <rect width="480" height="330" fill="#e1cf8f" />
      <text x="14" y="21" className="s b">Loose Sorts</text><text x="466" y="21" textAnchor="end" className="s">40 faces, open licence</text>
      <g fill={INK}>
        <path d="M22 330 V112 Q22 96 40 96 H164 Q250 96 250 166 Q250 208 214 224 Q256 240 262 330 H172 Q170 268 134 266 H112 V330Z" />
        <path d="M322 330 H262 Q258 214 322 206Z" />
      </g>
      <path d="M112 150 H146 Q166 150 166 176 Q166 202 146 202 H112Z" fill="#e1cf8f" />
      <path d="M0 32 H480 M322 32 V330 M322 190 H480 M322 262 H480" stroke={INK} strokeWidth="2.5" />
      <rect x="322" y="106" width="158" height="84" fill={INK} />
      <text x="332" y="88" style={{ font: "800 29px var(--display)" }}>Bun fight</text>
      <text x="332" y="164" fill="#e1cf8f" style={{ font: "300 24px var(--display)", letterSpacing: "1px" }}>LAST STOP</text>
      <text x="332" y="238" style={{ font: "900 27px var(--display)", fontStretch: "125%" }}>HEAVY</text>
      <text x="332" y="296" style={{ font: "italic 700 22px Georgia, serif" }}>Good sofa</text>
    </>
  );
}

function Notes() {
  return (
    <g fill="#ffe3e6">
      <rect width="480" height="330" fill="#2a1220" />
      <text x="20" y="28" className="s b">Hushnote</text><text x="460" y="28" textAnchor="end" className="s">On this machine. Offline.</text>
      <text x="20" y="82" style={{ font: "30px Georgia, serif" }}>Tuesday, the long one</text>
      {Array.from({ length: 74 }, (_, i) => {
        const h = 5 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.17)) * 38;
        return <rect key={i} x={20 + i * 6} y={(128 - h / 2).toFixed(1)} width="3.5" height={h.toFixed(1)} rx="1.7" fill="#e3abb1" opacity={i > 48 ? 0.35 : 1} />;
      })}
      {[["Priya, 14:02", "If we move the launch, we keep the weekend."], ["Tom, 14:03", "Then we move the launch."], ["Priya, 14:03", "That was easier than the agenda."]].map(([who, said], i) => (
        <g key={said}><text x="20" y={186 + i * 42} className="xs b" fill="#e3abb1">{who}</text><text x="20" y={201 + i * 42} style={{ font: "12px Georgia, serif" }}>{said}</text></g>
      ))}
      <rect x="286" y="170" width="174" height="124" rx="7" fill="#e3abb1" />
      <g fill="#2a1220"><text x="298" y="194" className="s b">What was decided</text>{["Launch moves to Monday 9th", "Tom tells the printers", "Shorter meetings"].map((t, i) => <text key={t} x="298" y={220 + i * 25} className="s">{t}</text>)}</g>
    </g>
  );
}

function Invoices() {
  const tone = { Paid: "#c2dfc9", Reminded: "#e9d7b5", Paused: "#d9dded" };
  const rows = [["Marlow Bakery", "£420", "Paid"], ["Oak & Iron", "£1,180", "Reminded"], ["Hatch Dental", "£760", "Paused"], ["Birchwood School", "£2,350", "Paid"], ["Luma Cycles", "£95", "Reminded"], ["The Tin Shed", "£640", "Paused"]];
  return (
    <>
      <rect width="480" height="330" fill="#eef0f8" />
      <rect width="136" height="330" fill="#4f6295" />
      <g fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round"><path d="M34 82 h68 v92 l-11 -8 -11 8 -12 -8 -11 8 -12 -8 -11 8z" fill="#e2cc8d" stroke="none" /><path d="M48 104 h40 M48 120 h40 M48 136 h22" stroke={INK} /></g>
      <g fill="#fff"><text x="14" y="28" className="s b">Paychaser</text><text x="14" y="282" className="l">£9,140</text><text x="14" y="300" className="xs">came in this month</text><text x="14" y="313" className="xs">without a phone call</text></g>
      <text x="154" y="36" className="m">Six invoices, no awkwardness</text>
      {rows.map(([who, sum, state], i) => (
        <g key={who} transform={`translate(154 ${54 + i * 44})`}><rect width="310" height="36" rx="5" fill="#fff" /><text x="12" y="22" className="s b">{who}</text><text x="146" y="22" className="s">{sum}</text><rect x="222" y="9" width="74" height="19" rx="9" fill={tone[state]} /><text x="259" y="22" textAnchor="middle" className="xs b">{state}</text></g>
      ))}
    </>
  );
}

function Fern() {
  return (
    <>
      <rect width="480" height="330" fill="#12301f" />
      <path d="M480 0 H300 Q340 60 300 120 Q260 210 330 330 H480Z M0 330 H190 Q120 250 0 262Z" fill="#2f4636" />
      {[[214, 300], [448, 40], [452, 260], [170, 262]].map(([x, y]) => <path key={x} d={`M${x} ${y} q-22 -26 0 -52 q22 26 0 52 M${x} ${y} q-34 -4 -40 -34 q32 2 40 34 M${x} ${y} q34 -4 40 -34 q-32 2 -40 34`} fill="#47654b" />)}
      <path d="M268 44 Q352 66 382 160 Q400 230 378 300 Q318 262 292 188 Q266 116 268 44Z" fill="#9fc38d" />
      <path d="M268 44 Q340 150 378 300 M290 82 l34 -8 M304 114 l44 -10 M290 130 l24 4 M320 146 l46 -8 M302 172 l30 0 M336 182 l48 -4 M316 212 l30 -4 M350 222 l38 0 M338 248 l22 -6" fill="none" stroke="#47654b" strokeWidth="3" strokeLinecap="round" />
      <rect x="244" y="28" width="164" height="286" rx="6" fill="none" stroke="#d1e8aa" strokeWidth="3" />
      <rect x="244" y="10" width="152" height="20" rx="4" fill="#d1e8aa" /><text x="252" y="24" className="s b">Hart's-tongue fern, 97%</text>
      <g fill="#fff"><text x="20" y="28" className="s b">fernlens</text><text x="20" y="116" className="xl">What's</text><text x="20" y="152" className="xl">that leaf?</text><text x="20" y="178" className="s">Point. Wait a second. Know.</text></g>
      <rect x="20" y="194" width="108" height="28" rx="5" fill="#d1e8aa" /><text x="74" y="212" textAnchor="middle" className="s b">Open the camera</text>
    </>
  );
}

const screens = { ferry: <Ferry />, plots: <Plots />, type: <Type />, notes: <Notes />, invoices: <Invoices />, fern: <Fern /> };

export default function Screen({ name, title }) {
  return <svg className="screen" viewBox="0 0 480 330" role="img" aria-label={`Illustrated screen from ${title}`}>{screens[name]}</svg>;
}
