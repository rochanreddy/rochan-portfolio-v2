// Everything you need to edit lives here.
// The jobs and school below are sample text. Replace them with your own.
export const content = {
  name: "Rochan",
  role: "Full-stack developer",
  email: "ayireddyrochanreddy123@gmail.com",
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
  recordTitle: "Six jobs. Same guy.",
  jobs: [
    { years: "2024 to Now", title: "Freelance full-stack developer", place: "Self-employed, remote", prop: "laptop" },
    { years: "2022 to 2024", title: "AI engineer", place: "Quiet Machines, remote", prop: "orb" },
    { years: "2021 to 2022", title: "Search lead", place: "Fennel & Reed, hybrid", prop: "lens" },
    { years: "2019 to 2021", title: "Automation specialist", place: "Northgate Supply, on site", prop: "robot" },
    { years: "2018 to 2019", title: "Product designer", place: "Studio Halfpast, on site", prop: "fan" },
    { years: "2016 to 2018", title: "Junior web developer", place: "Papercup, on site", prop: "laptop" },
  ],
  schoolTitle: "He also went to school.",
  school: "BSc Computer Science, Westmere University, 2016.",
};
