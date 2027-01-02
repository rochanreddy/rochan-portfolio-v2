// Everything you need to edit lives here.
export const content = {
  name: "Rochan",
  role: "Full-stack developer",
  email: "ayireddyrochanreddy123@gmail.com",
  whatsapp: "919059682992", // country code first, digits only
  intro: "Design, development, automation, search and AI, all in one place.",
  // prop: fan | laptop | robot | lens | orb.
  team: [
    { title: "Design", prop: "fan", skills: ["Interfaces", "Type and colour", "Prototypes", "Design systems"] },
    { title: "Development", prop: "laptop", skills: ["TypeScript, React", "Node, Python", "Databases", "Tests and deploys"] },
    { title: "Automation", prop: "robot", skills: ["Workflows", "Webhooks", "Queues and retries", "CRM and email"] },
    { title: "Search", prop: "lens", skills: ["Technical SEO", "Structured data", "Site speed", "Answer engines"] },
    { title: "AI", prop: "orb", skills: ["Retrieval", "Agents", "Local models", "Evaluation"] },
  ],
  // screen: which illustration in components/Screens.js the hands hold up
  // built: [what it does, what it is made with]
  projects: [
    { screen: "menler", kind: "AI education website", title: "Menler", summary: "AI fellowships in India, from first look to enrolment.", built: [["3D landing page", "Three.js"], ["Course checkout", "Express"], ["Leads and admin", "MongoDB"], ["Content studio", "Sanity"]], url: "https://menler.in" },
    { screen: "menlerLms", kind: "Learning platform", title: "Menler LMS", summary: "Where Menler students attend, submit and get certified.", built: [["Student and mentor app", "React"], ["Live classes", "Zoom"], ["Group chat", "Ably"], ["Grades and attendance", "MongoDB"]], url: "https://lms.menler.in" },
    { screen: "skeo", kind: "AI education website", title: "skeo", summary: "Learn the AI tools that matter by building with them.", built: [["Landing page", "Next.js"], ["Interface", "Tailwind CSS"], ["Campaigns and plans", "Sanity"], ["Data", "MongoDB"]], url: "https://skeoai.com" },
    { screen: "skeoLms", kind: "Learning platform", title: "skeo LMS", summary: "Lessons, quizzes, masterclasses and a job board.", built: [["Student app", "React"], ["Quizzes and grades", "Express"], ["Job board", "MongoDB"], ["Alerts", "Web Push"]], url: "https://lms.skeoai.com" },
  ],
  recordTitle: "Two jobs at once.\nSame guy.",
  // Each line of work: what he did, what with, and the object he picks up for it.
  jobs: [
    {
      title: "Full-stack developer", place: "Menler Learning Systems, Bengaluru", years: "Jun 2025 to now",
      work: [
        { did: "Company website, LMS and internal tools", using: "Next.js, React, Node.js", prop: "laptop" },
        { did: "Payments, refunds and GST invoices", using: "Cashfree, webhooks", prop: "laptop" },
        { did: "Admin dashboard for leads, payments and attendance", using: "Express, MongoDB", prop: "fan" },
        { did: "Certificates, reminders and weekly reports that run themselves", using: "LMS automation", prop: "robot" },
        { did: "Email outreach to colleges, with its own web crawler", using: "Multi-step campaigns", prop: "robot" },
        { did: "Pages that search engines can read", using: "Prerendering, schema.org", prop: "lens" },
        { did: "Servers, storage and background jobs", using: "AWS EC2, S3, Lambda", prop: "laptop" },
      ],
    },
    {
      title: "Full-stack developer, team lead", place: "MLRITM college website, Hyderabad", years: "Apr 2025 to May 2026",
      work: [
        { did: "Led the team that built and launched the official site", using: "Next.js, Tailwind CSS", prop: "laptop" },
        { did: "One set of components for every department", using: "React", prop: "fan" },
        { did: "Faster pages that rank better", using: "Server-side rendering", prop: "lens" },
      ],
    },
  ],
};
