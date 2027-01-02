// All page motion and touch behaviour. Layout lives in CSS; this feeds it progress values.
export default function startMotion() {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const part = (p, from, to) => clamp((p - from) / (to - from));
  const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(hover: none)").matches;
  const undo = [];
  const on = (el, type, fn, opts) => { el.addEventListener(type, fn, opts); undo.push(() => el.removeEventListener(type, fn, opts)); };

  // Tap or press Enter to open a card; opening one closes the others.
  const toggles = (els) => els.forEach((el) => on(el, "click", () => {
    const open = el.getAttribute("aria-expanded") !== "true";
    els.forEach((e) => e.setAttribute("aria-expanded", e === el && open));
  }));
  const members = $$(".member");
  toggles(members);
  toggles($$(".portrait"));

  // Job record: the figure picks up the object for the active row.
  const list = $(".jobs");
  const jobs = $$(".job");
  const panel = $(".record-figure");
  const poses = $$(".record-figure .pose");
  const pick = (job) => {
    if (job.classList.contains("on")) return;
    jobs.forEach((j) => j.classList.toggle("on", j === job));
    panel.dataset.prop = job.dataset.prop; // the panel takes that skill's colour
    poses.forEach((f) => f.classList.toggle("on", f.dataset.prop === job.dataset.prop));
  };
  jobs.forEach((job) => {
    on(job, "click", () => pick(job));
    if (!touch) on(job, "pointerenter", () => pick(job));
  });

  const staff = $("#staff");
  const work = $(".work-track");
  const projects = $$(".project");
  const dots = $$(".dots button");
  const stops = projects.length - 0.4;
  if (calm) return () => undo.forEach((f) => f());

  document.documentElement.classList.add("motion");
  const hero = $(".hero");
  const solo = $(".many");
  const title = $(".intro");
  const boards = $$(".board");
  const piles = $$(".pile");
  const contact = $(".contact");
  const links = $$(".bar nav a[href^='#']").map((el) => ({ el, section: $(el.getAttribute("href")) }));

  // Positions are measured once per layout, never while scrolling.
  let at = {};
  const gapWidth = () => parseFloat(getComputedStyle(hero).getPropertyValue("--gap")) || innerWidth * 0.174; // distance between neighbours in the resting line
  const measure = () => {
    const top = (el) => el.getBoundingClientRect().top + scrollY;
    // Start the lone figure at exactly the size and spot where they all merge.
    const foot = (el) => el.offsetTop + el.offsetHeight;
    solo.style.setProperty("--k", (members[0].offsetHeight / (solo.offsetHeight * 560 / 650)).toFixed(4));
    solo.style.setProperty("--dy", `${foot(members[0]) - foot(solo)}px`);
    // How far each figure has to walk, in spacings, and which way: one row, or two staggered rows on a tall screen.
    const tall = innerWidth <= innerHeight;
    const rise = (0.27 * members[0].offsetHeight) / gapWidth();
    walkers.forEach((w) => {
      const from = (name) => parseFloat(w.el.style.getPropertyValue(name));
      const side = from(tall ? "--col" : "--x");
      w.reach = tall ? Math.hypot(side, from("--row") * rise) : Math.abs(side);
      w.dir = side > 0 ? -1 : 1;
      w.heading = 0;
    });
    const track = (el) => ({ top: top(el), length: el.offsetHeight - el.firstElementChild.offsetHeight });
    at = {
      // Radians of leg swing per figure spacing, so the feet do not slide.
      stride: ((gapWidth() / members[0].offsetHeight) * 560 / 240) * Math.PI * 2,
      vh: innerHeight, hero: track(hero), end: top(hero) + hero.offsetHeight, work: track(work), contact: top(contact),
      jobs: jobs.map(top),
      links: links.map(({ section }) => [top(section), top(section) + section.offsetHeight]),
    };
  };

  // Scrolling says where to go; they walk there at a human pace, legs in step with the ground covered.
  const walkers = members.map((el) => ({
    el, reach: 0, dir: 1, heading: 0, m: -1, stride: 0, amount: 0,
    figure: el.querySelector(".walker"),
    // The right leg comes first and is mirrored, so its angles run the other way.
    legs: [...el.querySelectorAll(".hip")].map((hip, n) => ({ hip, knee: hip.querySelector(".knee"), ankle: hip.querySelector(".ankle"), flip: n ? 1 : -1 })),
  }));
  const PACE = 2; // fastest walk, in figure spacings per second
  let goal = 0; // how far into the hero, in screen heights

  // Then one arm per nudge of the wheel. A fast fling still brings them out one after another.
  const FIRST = 0.68, NEXT = 0.12, BEAT = 150;
  const arms = $$(".limb").sort((a, b) => a.dataset.order - b.dataset.order)
    .map((limb) => $$(`.solo [data-prop="${limb.dataset.prop}"]`)); // the arm, its label and its word
  let shown = 0;
  let rest = 0; // ms until the next arm may move
  const reach = (dt, open, snap) => {
    const want = open ? Math.min(arms.length, Math.max(0, Math.floor((goal - FIRST) / NEXT) + 1)) : 0;
    rest = Math.max(0, rest - dt);
    if (want !== shown && (snap || !open || !rest)) {
      shown = snap || !open ? want : shown + Math.sign(want - shown);
      rest = Math.abs(want - shown) > 1 ? BEAT * 0.75 : BEAT; // keep up with a fast scroll
      arms.forEach((pair, i) => pair.forEach((el) => el.classList.toggle("out", i < shown)));
    }
    hero.classList.toggle("full", shown === arms.length);
    return want !== shown;
  };

  const pose = (w, heading) => {
    const a = w.amount;
    w.legs.forEach(({ hip, knee, ankle, flip }) => {
      const t = w.stride + (flip < 0 ? Math.PI : 0);
      const face = heading * flip;
      const swing = -face * 17 * Math.sin(t) * a;
      const bend = face * 34 * Math.max(0, Math.cos(t)) * a;
      hip.style.transform = a ? `rotate(${swing.toFixed(2)}deg)` : "";
      knee.style.transform = a ? `rotate(${bend.toFixed(2)}deg)` : "";
      const turn = 1 - a * (1 + face); // toes point the way he walks
      ankle.style.transform = a ? `rotate(${(-(swing + bend) * 0.75).toFixed(2)}deg) scaleX(${turn.toFixed(3)})` : "";
    });
    const dip = Math.abs(Math.sin(w.stride)) * 1.7 * a;
    w.figure.style.transform = a ? `translateY(${dip.toFixed(2)}%) rotate(${(heading * 2.2 * a).toFixed(2)}deg)` : "";
  };

  const walk = (dt, snap) => {
    const s = dt / 1000;
    let busy = false;
    walkers.forEach((w) => {
      const lag = (Math.min(2.5, Math.max(0.5, w.reach)) - 0.5) * 0.075; // the nearest set off first
      const want = part(goal, 0.03 + lag, 0.36 + lag);
      const was = w.m;
      const gap = want - was;
      const cap = (PACE * (goal > 0.58 ? 2.4 : 1.15) * s) / Math.max(0.5, w.reach);
      w.m = snap || was < 0 || Math.abs(gap) < 0.001 ? want : was + Math.max(-cap, Math.min(cap, gap * (1 - Math.exp(-s / 0.09))));
      const step = was < 0 || snap ? 0 : (w.m - was) * w.reach;
      const speed = Math.abs(step) / s;
      const target = Math.min(1, speed / 0.5);
      const before = w.amount;
      w.amount += (target - w.amount) * (1 - Math.exp(-s / (target > w.amount ? 0.07 : 0.11)));
      if (snap || (w.amount < 0.01 && !target)) w.amount = 0;
      if (step) { w.stride += Math.abs(step) * at.stride; w.heading = Math.sign(step) * w.dir; }
      if (w.m !== was) w.el.style.setProperty("--m", w.m.toFixed(4));
      if (w.amount || before) pose(w, w.heading || w.dir);
      if (w.amount || w.m !== want) busy = true;
    });
    // One figure is left only once everybody has arrived.
    const arrived = walkers.every((w) => w.m > 0.985);
    const here = walkers.filter((w) => w.m > 0.93).length;
    const one = arrived && goal >= 0.52;
    const open = one && goal >= 0.58;
    const count = String(one ? 1 : Math.max(1, members.length - here));
    if (staff.textContent !== count) {
      staff.textContent = count;
      staff.animate([{ transform: "translateY(55%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.16, 1, .3, 1)" });
    }
    hero.classList.toggle("one", one);
    if (open && !hero.classList.contains("open")) rest = goal > FIRST + NEXT ? 240 : 420; // let him step forward first
    hero.classList.toggle("open", open);
    return reach(dt, open, snap) || busy;
  };

  const drawHero = (p) => {
    goal = (p * at.hero.length) / at.vh;
    if (goal > 0.03) members.forEach((e) => { if (e.getAttribute("aria-expanded") === "true") e.setAttribute("aria-expanded", false); });
    hero.classList.toggle("moving", goal > 0.03);
    title.style.setProperty("--title", ease(part(goal, 0.03, 0.29)).toFixed(4));
  };

  const drawWork = (p) => {
    const w = p * stops;
    const active = Math.min(projects.length - 1, Math.floor(w + 0.45));
    const landed = projects.map((_, i) => (i ? ease(part(w, i - 0.75, i - 0.15)) : 1));
    projects.forEach((el, i) => {
      el.classList.toggle("on", i === active);
      boards[i].style.setProperty("--in", landed[i].toFixed(4));
      piles[i].style.setProperty("--next", (landed[i + 1] ?? 0).toFixed(4));
    });
    dots.forEach((d, i) => (i === active ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
  };

  // The page ends at the reveal until the reveal has played, so no flick, however hard, can skip it.
  const root = document.documentElement;
  const SETTLE = 800; // ms for the last arm to land and be seen
  let held = false;
  let free = false; // a menu link may pass straight through
  let settled = 0;
  let pushed = 0;
  const setHeld = (value) => { held = value; root.classList.toggle("held", value); };
  const letThrough = () => { free = true; if (held) setHeld(false); };
  const hold = (dt, now, y) => {
    const inside = y + innerHeight <= at.end + 1;
    const full = hero.classList.contains("full");
    settled = full ? settled + dt : 0;
    if (!inside) free = false;
    if (!held) { if (inside && !full && !free) setHeld(true); return false; }
    // Leftover momentum from the same flick should run out here, not in the next section.
    if (settled > SETTLE && (now - pushed > 120 || settled > SETTLE + 900)) setHeld(false);
    return held && full;
  };

  // Scroll progress glides to its target, so a mouse wheel feels as smooth as a finger.
  const glide = { hero: -1, work: -1 };
  let frame = 0;
  let last = 0;
  let lastY = -1;
  const draw = (now) => {
    const dt = Math.min(50, now - last || 16);
    last = now;
    frame = 0;
    const y = scrollY;
    let busy = false;
    for (const [key, paint] of [["hero", drawHero], ["work", drawWork]]) {
      const aim = clamp((y - at[key].top) / at[key].length);
      const was = glide[key];
      if (aim === was) continue;
      const gap = aim - was;
      const next = was < 0 || Math.abs(gap) < 0.0005 ? aim : was + gap * (1 - Math.exp(-dt / (touch ? 45 : 95)));
      glide[key] = next;
      paint(next);
      if (next !== aim) busy = true;
    }
    // Off screen there is nobody watching, so skip the walk.
    if (walk(dt, y > at.hero.top + at.hero.length + at.vh)) busy = true;
    if (hold(dt, now, y)) busy = true;
    // The line passing the middle is the one he works on, unless a mouse is choosing.
    if (y !== lastY && y + at.vh > at.jobs[0] && y < at.contact && !list.matches(":hover")) {
      const line = y + at.vh * 0.58;
      pick(jobs[Math.max(0, at.jobs.findLastIndex((t) => t <= line))]);
    }
    lastY = y;
    const arrived = (y + at.vh - at.contact) / at.vh;
    if (arrived > 0.55) contact.classList.add("in");
    else if (arrived < 0.25) contact.classList.remove("in");
    links.forEach(({ el }, i) => {
      const [from, to] = at.links[i];
      const here = y + at.vh * 0.4 >= from && y + at.vh * 0.4 < to;
      here ? el.setAttribute("aria-current", "true") : el.removeAttribute("aria-current");
    });
    if (busy) queue();
  };
  const queue = () => { frame ||= requestAnimationFrame(draw); };

  dots.forEach((dot, i) => on(dot, "click", () => letThrough() || scrollTo({ top: at.work.top + (at.work.length * Math.min(stops, i)) / stops + 1, behavior: "smooth" })));

  $$("a[href^='#']:not([href='#top'])").forEach((el) => on(el, "click", letThrough));
  on($(".rest"), "focusin", (e) => { if (held) { letThrough(); e.target.scrollIntoView({ block: "center" }); } }); // Tab key
  on(window, "wheel", () => { pushed = performance.now(); free = false; }, { passive: true });
  on(window, "touchstart", () => { free = false; }, { passive: true });
  on(window, "touchmove", () => { pushed = performance.now(); }, { passive: true });

  // Later sections rise into place the first time they are seen.
  const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) { target.classList.add("seen"); seen.unobserve(target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  $$(".rise").forEach((el) => seen.observe(el));

  measure();
  // Arriving on a link such as /#work goes there directly.
  const linked = links.find(({ el }) => el.hash === location.hash);
  if (linked && performance.getEntriesByType("navigation")[0]?.type === "navigate") {
    free = true;
    linked.section.scrollIntoView({ behavior: "instant" });
  }
  draw(performance.now());
  on(window, "scroll", queue, { passive: true });
  // Watching the page's size catches rotation and late fonts, and ignores the mobile address bar.
  const watcher = new ResizeObserver(() => { measure(); queue(); });
  watcher.observe(document.body);
  on(window, "resize", () => { measure(); queue(); });
  if (!touch) on(contact, "pointermove", (e) => {
    contact.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
    contact.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  return () => {
    cancelAnimationFrame(frame);
    watcher.disconnect();
    seen.disconnect();
    root.classList.remove("motion", "held");
    undo.forEach((f) => f());
  };
}
