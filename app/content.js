// Everything you need to edit lives here.
// The projects, jobs and school below are the sample text from the video. Replace them with your own.
export const content = {
  name: "Rochan",
  role: "Full-stack developer",
  email: "ayireddyrochanreddy123@gmail.com",
  // prop: fan | laptop | robot | lens | orb | tv.
  team: [
    { title: "Design", prop: "fan", skills: ["Interfaces", "Type and colour", "Prototypes", "Design systems"] },
    { title: "Development", prop: "laptop", skills: ["TypeScript, React", "Node, Python", "Databases", "Tests and deploys"] },
    { title: "Automation", prop: "robot", skills: ["Workflows", "Webhooks", "Queues and retries", "CRM and email"] },
    { title: "Search", prop: "lens", skills: ["Technical SEO", "Structured data", "Site speed", "Answer engines"] },
    { title: "AI", prop: "orb", skills: ["Retrieval", "Agents", "Local models", "Evaluation"] },
    { title: "Video", prop: "tv", skills: ["Editing", "Motion", "Sound", "Captions"] },
  ],
  // screen: which illustration in components/Screens.js the hands hold up
  projects: [
    { screen: "ferry", kind: "Client work", title: "Tidewright", summary: "Runs a ferry company, from ticket to tide.", did: ["Product design", "Full-stack development", "Timetable engine", "Deployment"], url: "https://tidewright.example" },
    { screen: "plots", kind: "Client work", title: "Plotwise", summary: "1,900 allotments, one waiting list.", did: ["Design", "Full-stack development", "Maps", "Access control"], url: "https://plotwise.example" },
    { screen: "type", kind: "Open source", title: "Loose Sorts", summary: "Forty open-source typefaces. Take one.", did: ["Design", "Front end", "Motion", "SEO, AEO, GEO"], url: "https://loosesorts.example" },
    { screen: "notes", kind: "Self-hosted AI", title: "Hushnote", summary: "Meetings in, notes out. Nothing leaves the building.", did: ["Transcription", "Local models", "API", "Design"], url: "https://hushnote.example" },
    { screen: "invoices", kind: "Automation", title: "Paychaser", summary: "Invoices that know when to stop asking.", did: ["Workflows", "Safety limits", "Dashboard", "Email delivery"], url: "https://paychaser.example" },
    { screen: "fern", kind: "Computer vision", title: "Fernlens", summary: "Point it at a leaf.", did: ["Image model", "Mobile app", "Dataset", "Benchmarking"], url: "https://fernlens.example" },
  ],
  extras: [
    { title: "Small Hours", summary: "a radio for night shifts" },
    { title: "Breadline", summary: "bakery orders by text" },
    { title: "Lost Gloves", summary: "a city-wide lost and found" },
    { title: "Kerning Cat", summary: "a type game" },
  ],
  recordTitle: "Seven jobs. Same guy.",
  jobs: [
    { years: "2024 to Now", title: "Freelance full-stack developer", place: "Self-employed, remote", prop: "laptop" },
    { years: "2022 to 2024", title: "AI engineer", place: "Quiet Machines, remote", prop: "orb" },
    { years: "2021 to 2022", title: "Search lead", place: "Fennel & Reed, hybrid", prop: "lens" },
    { years: "2019 to 2021", title: "Automation specialist", place: "Northgate Supply, on site", prop: "robot" },
    { years: "2018 to 2019", title: "Product designer", place: "Studio Halfpast, on site", prop: "fan" },
    { years: "2017 to 2018", title: "Video editor", place: "Channel Eleven and a Half, on site", prop: "tv" },
    { years: "2016 to 2017", title: "Junior web developer", place: "Papercup, on site", prop: "laptop" },
  ],
  schoolTitle: "He also went to school.",
  school: "BSc Computer Science, Westmere University, 2016.",
};
