import { Figure, HoldingHand, ManyArms, ReachingArm, Walker } from "../components/Figure";
import Scene, { Tags } from "../components/Scene";
import Screen from "../components/Screens";
import ScrollMotion from "../components/ScrollMotion";
import { content } from "./content";

// The rounded top of each section.
const Lip = () => <div className="lip" aria-hidden="true" />;

export default function Home() {
  const { name, role, email, intro, team, projects, recordTitle, jobs } = content;
  const mailto = `mailto:${email}`;
  const whatsapp = { href: `https://wa.me/${content.whatsapp}`, target: "_blank", rel: "noreferrer" };
  return (
    <>
      <ScrollMotion />
      <header className="bar">
        <a className="tag" href="#top"><b>{name}</b><span>Staff: <b id="staff">{team.length}</b></span></a>
        <nav aria-label="Main"><a href="#work">Work</a><a href="#record">Record</a><a className="hello" {...whatsapp}>Say hello</a></nav>
      </header>
      <main id="top">
        <section className="hero">
          <div className="stage">
            <Scene />
            <div className="lineup">
              <Tags />
              <div className="intro">
                <h1><span>Meet</span> <span>the team.</span></h1>
                <p>{intro}</p>
                <div className="pills"><a className="button" href="#work">See the work</a><a className="button second" {...whatsapp}>Say hello</a></div>
              </div>
              {team.map((t, i) => (
                <button type="button" className="member" aria-expanded="false" aria-label={t.title} key={t.title} style={{ "--x": i - 2, "--col": (i - 2) / 2, "--row": i % 2, "--z": [1, 2, 5, 4, 3][i], "--zm": i % 2 ? 1 : 2 }}>
                  <Walker prop={t.prop} />
                  <span className="badge">{t.title}</span>
                </button>
              ))}
            </div>
            <div className="solo">
              <h2><span>It’s one</span> <span>guy.</span></h2>
              <ManyArms team={team} name={name} role={role} />
              <p className="trades">{team.map(({ title }, i) => <span key={title} data-prop={team[i].prop}>{i && title !== title.toUpperCase() ? title.toLowerCase() : title}{i < team.length - 1 ? "," : "."} </span>)}</p>
              <a className="button" href={mailto}>Hire the team</a>
            </div>
          </div>
        </section>

        {/* Everything after the reveal. It stays shut until the reveal has played, so a hard flick cannot skip it. */}
        <div className="rest">
        <section className="work" id="work">
          <Lip />
          <div className="work-track" style={{ "--n": projects.length }}>
            <div className="work-stage">
              {projects.map((p, i) => (
                <article className="project" key={p.title} style={{ "--tilt": `${i % 2 ? 9 : -9}deg` }}>
                  <div className="about">
                    <p className="kind">{p.kind}</p>
                    <h3>{p.title}</h3>
                    <p className="summary">{p.summary}</p>
                    <ul>{p.built.map(([what, tool]) => <li key={what}><span>{what}</span><b>{tool}</b></li>)}</ul>
                    <a className="button" href={p.url}>{p.url.replace("https://", "")}</a>
                  </div>
                  <div className="board-at"><div className="pile"><div className="board"><Screen name={p.screen} title={p.title} /></div></div></div>
                </article>
              ))}
              <div className="hands"><HoldingHand side="left" /><HoldingHand side="right" /></div>
              <div className="dots" role="group" aria-label="Projects">{projects.map((p) => <button type="button" key={p.title} aria-label={`Go to ${p.title}`} />)}</div>
            </div>
          </div>
        </section>

        <section className="org">
          <Lip />
          <h2 className="rise">Everyone reports to {name}.</h2>
          <div className="boss rise"><Figure prop="card" name={name} crop /></div>
          <ul className="chart">
            {team.map((t, i) => (
              <li className="rise" style={{ "--i": i }} key={t.title}>
                <button type="button" className="portrait" data-prop={t.prop} aria-expanded="false" aria-label={`${t.title}: ${t.skills.join(", ")}`}>
                  <Figure prop={t.prop} crop />
                  <span className="skills">{t.skills.map((s) => <span key={s}>{s}</span>)}</span>
                </button>
                <p><b>{t.title}</b><span>{name}</span></p>
              </li>
            ))}
          </ul>
        </section>

        <section className="record" id="record">
          <Lip />
          <h2 className="rise">{recordTitle}</h2>
          <div className="record-figure" data-prop={jobs[0].work[0].prop}>
            {team.map((t) => <div className={t.prop === jobs[0].work[0].prop ? "pose on" : "pose"} data-prop={t.prop} key={t.prop}><Figure prop={t.prop} /></div>)}
          </div>
          <div className="jobs">
            {jobs.map((j, n) => (
              <article key={j.place}>
                <header><h3>{j.title}</h3><p>{j.place}</p><p>{j.years}</p></header>
                <ul>{j.work.map((w, i) => <li className={n || i ? "job" : "job on"} data-prop={w.prop} key={w.did}><b>{w.did}</b><span>{w.using}</span></li>)}</ul>
              </article>
            ))}
            <a className="button" href={`${mailto}?subject=Full%20record`}>Ask for the full record</a>
          </div>
        </section>

        <section className="contact" id="contact">
          <Lip />
          <div className="reachers">{[0, 1, 2, 3, 4].map((i) => <div key={i}><ReachingArm /></div>)}</div>
          <h2>Hire one.<br />Get five.</h2>
          <a className="button" href={mailto}>{email}</a>
        </section>
        </div>
      </main>
    </>
  );
}
