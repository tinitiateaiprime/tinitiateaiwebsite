COURSE("ai", {
  name: "Artificial Intelligence",
  card: "Build chatbots, search and assistants that answer from real company data.",
  colour: "yellow",
  picture: "ai",

  welcome: {
    title: "You already use AI. Now learn to build with it.",
    lead: "Anyone can type a question into a chatbot. Companies pay for people who can connect AI to their own documents, make its answers reliable and turn it into a product.",
    points: ["Whether the jobs are real", "Whether you can get one, and how hard it is", "What you will learn and how a class feels"]
  },

  jobs: {
    title: "Demand for people who build AI agents more than tripled in a year",
    figure: "+260%",
    figureText: "growth in demand for agentic AI engineers in India, 2026 compared with 2025.",
    chart: "Growth in demand, 2026 compared with 2025",
    unit: "%", plus: true,
    bars: [["Agentic AI engineer", 260, true], ["GenAI solutions architect", 120], ["AI product owner", 120], ["LLM engineer", 86.5], ["MLOps engineer", 82.2]],
    note: "These are new roles growing from a small base, so this is an early time to join.",
    // Logos shown under the chart: a few words, then the names. Pictures come from assets/icons.js
    sources: [["Study by", "CIEL HR"], ["Reported by", "Business Today"]],
    // Where the numbers come from. For your team only, not shown on the page
    source: "CIEL HR analysis, reported by Business Today, September 2026",
    url: "https://www.businesstoday.in/jobs/story/ai-job-shift-agentic-ai-engineers-emerge-as-the-hottest-tech-hire-demand-up-260-percent-553968-2026-09-08",
    roles: ["AI Engineer", "AI Developer", "Prompt Engineer", "ML Engineer", "Agentic App Developer"],
    hiring: "[[Names of companies hiring for AI roles]]",
    salary: [["Fresher", 6, 9], ["1 to 3 years", 10.3, 11.3], ["3 to 6 years", 15.3, 17], ["6 to 9 years", 22.5, 29.8]], // from, to, in lakh per year
    salaryFrom: ["AmbitionBox", "Taggd"],
    salaryNote: "Averages from salaries people reported. The 6 to 9 year range comes from only 39 people, and the fresher range is a recruiter's estimate.",
    // Where the numbers come from. For your team only, not shown on the page
    salarySources: [["AmbitionBox, December 2026", "https://futuremindsaiacademy.com/blog/ai-engineer-salary-in-india"], ["Taggd for freshers", "https://taggd.in/blogs/ai-engineer-salary/"]]
  },

  chances: {
    title: "High demand, and a working project is your best way in",
    people: [
      ["Fresher", "Needs strong practice", "Many people list AI on a resume. A working app that you can demo sets you apart."],
      ["Non-IT student", "Tough to enter", "Start with Python and go step by step. Knowing a field such as finance or health helps."],
      ["Working developer", "Fair chance", "You can already build software. You add AI skills on top."]
    ],
    checks: ["Can you build an app around an AI model?", "Can you explain why it gave a wrong answer?", "Do you know how to test and limit it?"],
    work: [
      ["Learning the basics", "Moderate", "Python takes practice. Your first AI app comes soon after that."],
      ["Daily pressure", "Moderate", "The same question can get different answers. Testing methods make this manageable."],
      ["Keeping up with changes", "Heavy", "New models arrive all the time. Once you know the basics, each one is easier to learn."]
    ]
  },

  course: {
    title: "Think of training a very well-read new employee",
    simple: [
      ["Instruct", "They have read a lot but don't know your company. You learn to give clear instructions.", "message-2"],
      ["Inform", "You hand them the right documents, so they answer from facts and not from guesses.", "file-text"],
      ["Supervise", "You give them tools, set limits and check their work before customers see it.", "shield-check"]
    ],
    codingAnswer: "Yes, you can start with no coding. You learn Python on the way.",
    coding: "The first step is Python from zero. You don't need advanced maths, because you build with existing AI models and don't create them from scratch.",
    suits: ["You are curious and like to experiment", "You want to build products people talk to", "You are happy to keep learning"],
    notFor: "If you want a field that changes slowly, look at Data Governance."
  },

  topics: {
    title: "From your first line of Python to AI that does the work",
    stages: [
      ["Basics", [
        ["Python", "Learn the language that most AI apps are written in.", ["Variables and operators", "Collections and strings", "Functions", "Handling errors"]],
        ["AI MasterClass", "Understand how today's AI works and what it can't do.", ["Foundation models", "Prompt engineering", "Answering from documents (RAG)", "Agentic systems"]]
      ]],
      ["Core skills", [
        ["Claude SDK", "Build apps with Claude that can use tools.", ["Claude app development", "Tool use", "Connecting to other systems (MCP)", "Agents"]],
        ["Google Gemini SDK", "Build with Google's models.", ["Gemini SDK", "Agent Development Kit"]],
        ["Python FastAPI", "Put your AI behind a real app that others can use.", ["API development", "Async services"]]
      ]],
      ["Job ready", [
        ["Agentic Development", "Build AI that plans and completes tasks in several steps.", ["AI agents", "Agentic loops", "Multi-agent swarms"]],
        ["LangGraph and CrewAI", "Use popular frameworks to make agents work together.", ["Stateful workflows", "Agent roles", "Guardrails"]],
        ["AWS and Azure AI", "Run AI apps on the clouds that companies use.", ["AWS Bedrock", "AWS Strands", "Azure Foundry"]]
      ]]
    ],
    tools: ["Python", "OpenAI", "Claude", "LangChain", "Hugging Face", "Pinecone"]
  },

  demo: {
    tool: "Python",
    title: "Let's build an assistant that answers staff questions",
    lead: "An employee wants to know how many leave days they get.",
    steps: [
      { say: "First, we ask an AI model directly. Can we trust this answer?",
        code: "ask(\"How many leave days do I get?\")",
        result: { type: "chat", lines: [["me", "How many leave days do I get?"], ["ai", "Many companies give between 12 and 25 days. It depends on your employer."]] },
        answer: "It sounds good but it is no help. The model has never seen this company's policy." },
      { say: "So we give it the policy. We search for the part that matches the question.",
        code: "docs = load(\"leave-policy.pdf\")\npart = search(docs, \"leave days\")\nprint(part)",
        result: { type: "chat", lines: [["doc", "leave-policy.pdf, page 2: Full-time staff receive 24 days of paid leave each year."]] },
        answer: "We don't send the whole file. We find the one paragraph that matters." },
      { say: "Now we ask again, and send that paragraph along with the question.",
        code: "ask(\"How many leave days do I get?\",\n    use_only=part, show_source=True)",
        result: { type: "chat", lines: [["me", "How many leave days do I get?"], ["ai", "Full-time staff get 24 days of paid leave a year. Source: leave-policy.pdf, page 2."]] },
        answer: "This is called RAG. It is one of the most useful ideas in the course." },
      { say: "Last, we test it with a question the policy doesn't answer.",
        code: "ask(\"Can I bring my dog to work?\",\n    use_only=part, show_source=True)",
        result: { type: "chat", lines: [["me", "Can I bring my dog to work?"], ["ai", "The leave policy doesn't cover that. Please ask your HR team."]] },
        answer: "Saying \"I don't know\" is a feature. Building that habit into AI is part of the job." }
    ],
    note: "The code is simplified and the replies are samples."
  },

  jobHelp: {
    title: "You leave with AI apps that people can try",
    projects: [
      ["Company document assistant", "Answer questions from PDFs and show the source of each answer.", ["LangChain", "Pinecone"]],
      ["Customer support agent", "Look up an order, answer the customer and pass hard cases to a person.", ["Claude"]],
      ["Research crew", "Several agents that search, write and check a short report.", ["CrewAI"]]
    ]
  },

  start: {
    title: "Try two classes free, then decide",
    batches: [["Weekday batch", "[[Weekday start date and time]]"], ["Weekend batch", "[[Weekend start date and time]]"], ["Course fee", "[[Course fee]]"]]
  },

  review: ["Chance and work ratings in section 3", "Project ideas in section 7"]
});
