COURSE("full-stack", {
  name: "Full Stack",
  card: "Build complete web products, from the screen to the database.",
  colour: "black",
  picture: "fullstack",

  welcome: {
    title: "Have an idea for an app? Learn to build all of it.",
    lead: "The screen you tap, the logic behind it and the place where your data is saved: a full stack developer can build all three and make them work together.",
    points: ["Whether the jobs are real", "Whether you can get one, and how hard it is", "What you will learn and how a class feels"]
  },

  jobs: {
    title: "One in five tech job posts is for a software engineer",
    figure: "4,739",
    figureText: "posts for software engineers and full stack developers together, in one month of 2026.",
    chart: "Share of 18,752 tech job posts in India",
    unit: "%",
    bars: [["Software engineer", 20.3, true], ["Data analyst", 13.5], ["DevOps", 9.0], ["Data engineer", 7.7], ["Testing (QA)", 6.7], ["Full stack", 5.0, true]],
    note: "Full stack skills fit both highlighted roles, because many software engineer jobs cover the same work.",
    // Logos shown under the chart: a few words, then the names. Pictures come from assets/icons.js
    sources: [["Job posts from", "LinkedIn", "Naukri"], ["Study by", "PrepNPlaced"], ["Reported by", "Careers360"]],
    // Where the numbers come from. For your team only, not shown on the page
    source: "PrepNPlaced study, reported by Careers360, October 2026",
    url: "https://news.careers360.com/tech-hiring-india-2026-entry-senior-level-jobs-data-engineering-share-doubles-freshers-experienced-linkedin-naukri-job-posting",
    roles: ["Full Stack Developer", "Java Full Stack Developer", "Frontend Developer", "Backend Developer"],
    hiring: "Most job posts: Wipro, Larsen & Toubro, NTT DATA",
    salary: [["Fresher", 4.1, 4.5], ["1 to 3 years", 5.3, 5.9], ["3 to 6 years", 9.3, 10.3], ["6 to 9 years", 14.3, 15.8]], // from, to, in lakh per year
    salaryFrom: ["AmbitionBox"],
    salaryNote: "Averages from salaries people reported.",
    // Where the numbers come from. For your team only, not shown on the page
    salarySources: [["AmbitionBox, December 2026", "https://futuremindsaiacademy.com/blog/full-stack-developer-salary-in-india"]]
  },

  chances: {
    title: "Many openings, and a live app helps you stand out",
    people: [
      ["Fresher", "Fair chance", "This is a common first job in tech. A live app that you built yourself gets you noticed."],
      ["Non-IT student", "Needs strong practice", "Your work speaks for you here. Plan to code a little almost every day."],
      ["Working in IT", "Fair chance", "Testers and support engineers already know how software breaks."]
    ],
    checks: ["Can you build a small feature live?", "Can you explain your own project's code?", "Can you find and fix a bug calmly?"],
    work: [
      ["Learning the basics", "Moderate", "You see results on screen from the first week, which keeps you going."],
      ["Daily pressure", "Moderate", "Release weeks are busy. Testing and teamwork make them calmer."],
      ["Amount to learn", "Heavy", "There are many parts. You learn one layer at a time, and each explains the next."]
    ]
  },

  course: {
    title: "Think of a restaurant",
    simple: [
      ["Frontend", "The dining area: everything the customer sees and touches.", "browser"],
      ["Backend", "The kitchen: it takes the order, follows the rules and prepares the result.", "server"],
      ["Database", "The store room: everything is kept in its place, ready to be used.", "database"]
    ],
    codingAnswer: "Yes, you can start with no coding. You learn by building.",
    coding: "You start with programming foundations, then write code in nearly every class. If you enjoy making things work, that is the fun part.",
    suits: ["You like building things you can see and use", "You don't give up when something breaks", "You may want to freelance or start up one day"],
    notFor: "If you want to write less code, look at Data Governance."
  },

  topics: {
    title: "One layer at a time, until you can build a whole product",
    stages: [
      ["Basics", [
        ["Programming foundations", "Learn to think in steps and write clean code.", ["Programming basics", "Data structures", "Objects and classes"]],
        ["APIs", "Learn how apps talk to each other.", ["REST", "GraphQL", "gRPC"]],
        ["Authentication", "Let the right people in and keep others out.", ["OAuth", "OpenID Connect"]]
      ]],
      ["Core skills", [
        ["Full Stack MasterClass", "See how all the layers of an app work together.", ["Frontend architecture", "Backend services", "Databases"]],
        ["Node.js, React and Next.js", "Build fast, modern websites with JavaScript.", ["React", "Next.js App Router", "Node.js"]],
        ["Microservices", "Split a big app into small parts that work together.", ["Service boundaries", "Distributed systems", "Event-driven design"]]
      ]],
      ["Job ready", [
        ["Java Full Stack", "A backend used widely in large companies.", ["Spring Boot", "Microservices"]],
        ["Python FastAPI", "A quick way to build backends, often used with AI.", ["API development", "Async services"]],
        ["C# and .NET", "Microsoft's platform for business apps.", ["C#", "ASP.NET architecture"]]
      ]]
    ],
    tools: ["React", "Node.js", "Java", "FastAPI", "PostgreSQL", "Git"]
  },

  demo: {
    tool: "Python FastAPI",
    title: "Let's build a small online tea shop",
    lead: "We start with a plain list and end with orders that are saved.",
    steps: [
      { say: "First, the frontend. We describe what the customer should see.", tool: "HTML",
        code: "<h2>Tea shop</h2>\n<ul>\n  <li>Masala tea</li>\n  <li>Ginger tea</li>\n</ul>",
        result: { type: "app", title: "Tea shop", items: [["Masala tea", ""], ["Ginger tea", ""]] },
        answer: "It works, but it is fixed. To change a price, we would have to edit the page." },
      { say: "Next, the backend. It sends the menu to the page.",
        code: "@app.get(\"/menu\")\ndef menu():\n    return [\n      {\"name\": \"Masala tea\", \"price\": 20},\n      {\"name\": \"Ginger tea\", \"price\": 25},\n      {\"name\": \"Lemon tea\", \"price\": 15},\n    ]",
        result: { type: "app", title: "Tea shop", items: [["Masala tea", "₹20"], ["Ginger tea", "₹25"], ["Lemon tea", "₹15"]] },
        answer: "The page now asks the backend for the menu, so the shop can change it any time." },
      { say: "Now, the database. Try the order buttons.",
        code: "@app.post(\"/orders\")\ndef order(item: str):\n    db.execute(\n      \"INSERT INTO orders (item) VALUES (%s)\",\n      [item])",
        result: { type: "app", title: "Tea shop", items: [["Masala tea", "₹20"], ["Ginger tea", "₹25"], ["Lemon tea", "₹15"]], button: "Order" },
        answer: "Each click goes from the screen to the backend to the database. That is the full stack." }
    ],
    note: "The code is shortened. The buttons are a demonstration and place no real order."
  },

  jobHelp: {
    title: "You leave with a live app to demo in interviews",
    projects: [
      ["Online shop", "Products, cart, login and orders, from screen to database.", ["React", "Node.js", "PostgreSQL"]],
      ["Booking app", "Choose a time slot, get a confirmation and manage bookings.", ["React", "FastAPI", "PostgreSQL"]],
      ["Your own capstone", "Plan, build and deploy an idea of yours, then present it.", ["Git"]]
    ]
  },

  start: {
    title: "Try two classes free, then decide",
    batches: [["Weekday batch", "[[Weekday start date and time]]"], ["Weekend batch", "[[Weekend start date and time]]"], ["Course fee", "[[Course fee]]"]]
  },

  review: ["Chance and work ratings in section 3", "Project ideas in section 7"]
});
