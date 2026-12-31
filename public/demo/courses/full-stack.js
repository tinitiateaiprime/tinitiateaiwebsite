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
    title: "Ten steps from your first web page to a complete product",
    pick: "Choose your stack", // shown above the choices
    // Each step: [name, one plain line, what you learn, logos, free lesson]. Steps 1 to 3 are Basics, 4 to 7 Core skills, 8 to 10 Job ready
    roads: [
      { name: "React and Next.js", logo: "Next.js", steps: [
        ["Web basics", "Build your first pages and put them online.", ["HTML and CSS", "JavaScript", "Git and GitHub"], ["HTML", "Git"], "foundational/index.html"],
        ["Programming foundations", "Learn to think in steps and write clean code.", ["Programming basics in JavaScript", "Data structures", "Objects and classes"], ["Data structures"], "foundational/data-structures/index.html"],
        ["Databases", "Store data well and get it back quickly.", ["Tables, keys and joins", "SQL from zero", "Designing for a real app"], ["PostgreSQL"], "foundational/sql/index.html"],
        ["APIs", "How the screen talks to the server.", ["REST", "GraphQL", "gRPC"], ["OpenAPI", "GraphQL"], "foundational/apis/index.html"],
        ["React", "Build screens from small, reusable parts.", ["Components, props and state", "Forms and data loading", "TypeScript"], ["React"], "full-stack/nodejs-react-nextjs/index.html"],
        ["Next.js", "Fast websites that render on the server.", ["App Router and layouts", "Server and client components", "Server Actions and streaming"], ["Next.js"], "full-stack/nodejs-react-nextjs/index.html"],
        ["Node.js", "Run JavaScript on the server.", ["The event loop", "Building API endpoints", "Working with a database"], ["Node.js"], "full-stack/nodejs-react-nextjs/index.html"],
        ["Login and security", "Let the right people in and keep others out.", ["OAuth and OpenID Connect", "Tokens and sessions", "Roles and permissions"], ["OAuth", "OpenID Connect"], "foundational/authentication/index.html"],
        ["Microservices", "Split a big app into small parts that work together.", ["Where to draw the lines", "Messages and events", "When one app is better"], ["Microservices"], "foundational/microservices/index.html"],
        ["Capstone project", "Plan, build and launch a product of your own.", ["Screen, server and database", "Deployed with Docker or Vercel", "A live link for your resume"], ["React", "Node.js", "Docker"], "full-stack/index.html"]
      ] },
      { name: "Java", logo: "Java", steps: [
        ["Web basics", "Build your first pages and put them online.", ["HTML and CSS", "JavaScript", "Git and GitHub"], ["HTML", "Git"], "foundational/index.html"],
        ["Programming foundations", "Learn to think in steps and write clean code.", ["Programming basics in Java", "Data structures", "Objects and classes"], ["Data structures"], "foundational/data-structures/index.html"],
        ["Databases", "Store data well and get it back quickly.", ["Tables, keys and joins", "SQL from zero", "Designing for a real app"], ["PostgreSQL"], "foundational/sql/index.html"],
        ["APIs", "How the screen talks to the server.", ["REST", "GraphQL", "gRPC"], ["OpenAPI", "GraphQL"], "foundational/apis/index.html"],
        ["Java 21", "The language behind many banks and airlines.", ["Modern Java features", "Collections and streams", "Virtual threads"], ["Java"], "full-stack/java-fullstack/index.html"],
        ["Spring Boot", "Build a dependable backend quickly.", ["REST services", "Spring Data JPA and Hibernate", "Transactions and database migrations"], ["Spring Boot"], "full-stack/java-fullstack/index.html"],
        ["React for Java developers", "Put a modern screen on your backend.", ["Components and state", "Calling your Spring API", "Forms and errors"], ["React"], "full-stack/nodejs-react-nextjs/index.html"],
        ["Login and security", "Let the right people in and keep others out.", ["OAuth and OpenID Connect", "Tokens and sessions", "Roles and permissions"], ["OAuth", "OpenID Connect"], "foundational/authentication/index.html"],
        ["Spring Cloud", "Run many Java services as one system.", ["API gateway", "Service boundaries", "Caching"], ["Spring Boot", "Microservices"], "full-stack/java-fullstack/index.html"],
        ["Capstone project", "Plan, build and launch a product of your own.", ["Screen, server and database", "Packaged with Docker", "A live link for your resume"], ["Java", "React", "Docker"], "full-stack/index.html"]
      ] },
      { name: "Python", logo: "Python", steps: [
        ["Web basics", "Build your first pages and put them online.", ["HTML and CSS", "JavaScript", "Git and GitHub"], ["HTML", "Git"], "foundational/index.html"],
        ["Programming foundations", "Learn to think in steps and write clean code.", ["Programming basics in Python", "Data structures", "Objects and classes"], ["Data structures"], "foundational/data-structures/index.html"],
        ["Databases", "Store data well and get it back quickly.", ["Tables, keys and joins", "SQL from zero", "Designing for a real app"], ["PostgreSQL"], "foundational/sql/index.html"],
        ["APIs", "How the screen talks to the server.", ["REST", "GraphQL", "gRPC"], ["OpenAPI", "GraphQL"], "foundational/apis/index.html"],
        ["Python for the web", "Write code that handles many requests at once.", ["Async and await", "Types and validation", "Project structure"], ["Python", "Pydantic"], "foundational/python/index.html"],
        ["FastAPI", "A quick way to build backends, often used with AI.", ["Routes, services and repositories", "Automatic API documentation", "Dependency injection"], ["FastAPI"], "full-stack/python-fastapi/index.html"],
        ["React for Python developers", "Put a modern screen on your backend.", ["Components and state", "Calling your FastAPI service", "Forms and errors"], ["React"], "full-stack/nodejs-react-nextjs/index.html"],
        ["Login and security", "Let the right people in and keep others out.", ["OAuth and OpenID Connect", "Tokens and sessions", "Roles and permissions"], ["OAuth", "OpenID Connect"], "foundational/authentication/index.html"],
        ["Testing and background work", "Keep the app correct and fast.", ["Tests with Pytest", "Background tasks", "Database migrations with Alembic"], ["Python", "GitHub Actions"], "full-stack/python-fastapi/index.html"],
        ["Capstone project", "Plan, build and launch a product of your own.", ["Screen, server and database", "Packaged with Docker", "A live link for your resume"], ["FastAPI", "React", "Docker"], "full-stack/index.html"]
      ] },
      { name: "C# and .NET", logo: "C# and .NET", steps: [
        ["Web basics", "Build your first pages and put them online.", ["HTML and CSS", "JavaScript", "Git and GitHub"], ["HTML", "Git"], "foundational/index.html"],
        ["Programming foundations", "Learn to think in steps and write clean code.", ["Programming basics in C#", "Data structures", "Objects and classes"], ["Data structures"], "foundational/data-structures/index.html"],
        ["Databases", "Store data well and get it back quickly.", ["Tables, keys and joins", "SQL from zero", "Designing for a real app"], ["PostgreSQL"], "foundational/sql/index.html"],
        ["APIs", "How the screen talks to the server.", ["REST", "GraphQL", "gRPC"], ["OpenAPI", "GraphQL"], "foundational/apis/index.html"],
        ["C#", "Microsoft's main language for business software.", ["Types and classes", "LINQ", "Async code"], ["C#"], "full-stack/dotnet-csharp/index.html"],
        ["ASP.NET Core", "Build fast web APIs on .NET 8.", ["Minimal APIs and controllers", "Entity Framework Core", "Logging and monitoring"], ["C# and .NET"], "full-stack/dotnet-csharp/index.html"],
        ["The screen: Blazor or React", "Choose C# or JavaScript for the front.", ["Blazor components", "React with a .NET API", "Forms and errors"], ["C# and .NET", "React"], "full-stack/dotnet-csharp/index.html"],
        ["Login and security", "Let the right people in and keep others out.", ["OAuth and OpenID Connect", "Tokens and sessions", "Roles and permissions"], ["OAuth", "OpenID Connect"], "foundational/authentication/index.html"],
        ["Clean architecture", "Organise a large app so a team can work on it.", ["Layers and domains", "Commands and queries", "Testing"], ["C# and .NET"], "full-stack/dotnet-csharp/index.html"],
        ["Capstone project", "Plan, build and launch a product of your own.", ["Screen, server and database", "Deployed to Azure", "A live link for your resume"], ["C# and .NET", "Azure", "Git"], "full-stack/index.html"]
      ] }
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
    title: "Try two classes free, then decide"
  }
});
