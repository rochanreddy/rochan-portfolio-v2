import { Figure, HoldingHand, ManyArms, ReachingArm } from "../components/Figure";
import Scene from "../components/Scene";
import Screen from "../components/Screens";
import ScrollMotion from "../components/ScrollMotion";
import { content } from "./content";

// The skyline edge between sections.
const Steps = () => <div className="steps" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>;

export default function Home() {
  const { name, role, email, team, projects, recordTitle, jobs, schoolTitle, school } = content;
  const mailto = `mailto:${email}`;
  return (
    <>
      <ScrollMotion />
      <header className="bar">
        <a className="tag" href="#top"><b>{name}</b><span>Staff: <b id="staff">{team.length}</b></span></a>
        <nav aria-label="Main"><a href="#work">Work</a><a href="#record">Record</a><a className="hello" href={mailto}>Say hello</a></nav>
      </header>
      <main id="top">
        <section className="hero">
          <div className="stage">
            <Scene />
            <div className="lineup">
              <h1><span>Meet</span> <span>the team.</span></h1>
              {team.map((t, i) => (
                <button type="button" className="member" aria-expanded="false" aria-label={t.title} key={t.title} style={{ "--x": i - 2, "--col": (i - 2) / 2, "--row": i % 2, "--z": [1, 2, 5, 4, 3][i], "--zm": i % 2 ? 1 : 2 }}>
                  <Figure prop={t.prop} />
                  <span className="badge">{t.title}</span>
                </button>
              ))}
            </div>
            <div className="solo">
              <h2><span>It’s one</span> <span>guy.</span></h2>
              <ManyArms team={team} name={name} role={role} />
              <p className="trades">{team.map(({ title }, i) => <span key={title} data-prop={team[i].prop}>{i && title !== title.toUpperCase() ? title.toLowerCase() : title}{i < team.length - 1 ? "," : "."} </span>)}</p>
              <a className="button lilac" href={mailto}>Hire the team</a>
            </div>
          </div>
        </section>

        {/* Everything after the reveal. It stays shut until the reveal has played, so a hard flick cannot skip it. */}
        <div className="rest">
        <section className="work" id="work">
          <Steps />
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
                  <div className="board"><Screen name={p.screen} title={p.title} /></div>
                </article>
              ))}
              <div className="hands"><HoldingHand side="left" /><HoldingHand side="right" /></div>
              <div className="dots" role="group" aria-label="Projects">{projects.map((p) => <button type="button" key={p.title} aria-label={`Go to ${p.title}`} />)}</div>
            </div>
          </div>
        </section>

        <section className="org">
          <Steps />
          <h2>Everyone reports to {name}.</h2>
          <div className="boss"><Figure prop="card" name={name} crop /></div>
          <ul className="chart">
            {team.map((t) => (
              <li key={t.title}>
                <button type="button" className="portrait" aria-expanded="false" aria-label={`${t.title}: ${t.skills.join(", ")}`}>
                  <Figure prop={t.prop} crop />
                  <span className="skills">{t.skills.map((s) => <span key={s}>{s}</span>)}</span>
                </button>
                <p><b>{t.title}</b><span>{name}</span></p>
              </li>
            ))}
          </ul>
        </section>

        <section className="record" id="record">
          <Steps />
          <h2>{recordTitle}</h2>
          <div className="record-figure">
            {team.map((t) => <div className={t.prop === jobs[0].work[0].prop ? "pose on" : "pose"} data-prop={t.prop} key={t.prop}><Figure prop={t.prop} /></div>)}
          </div>
          <div className="jobs">
            {jobs.map((j, n) => (
              <article key={j.place}>
                <header><h3>{j.title}</h3><p>{j.place}</p><p>{j.years}</p></header>
                <ul>{j.work.map((w, i) => <li className={n || i ? "job" : "job on"} data-prop={w.prop} key={w.did}><b>{w.did}</b><span>{w.using}</span></li>)}</ul>
              </article>
            ))}
          </div>
          <div className="school">
            <h2>{schoolTitle}</h2>
            <ul>{school.map(([what, where, years]) => <li key={what}><b>{what}</b><span>{where}</span><span>{years}</span></li>)}</ul>
            <a className="button" href={`${mailto}?subject=Full%20record`}>Ask for the full record</a>
          </div>
        </section>

        <section className="contact" id="contact">
          <Steps />
          <div className="reachers">{[0, 1, 2, 3, 4].map((i) => <div key={i}><ReachingArm /></div>)}</div>
          <h2>Hire one.<br />Get five.</h2>
          <a className="button lilac" href={mailto}>{email}</a>
        </section>
        </div>
      </main>
    </>
  );
}
