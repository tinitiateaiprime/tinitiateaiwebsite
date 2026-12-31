// Text and links for the masterclass home page. Course text lives in each course file.
// Lesson and guide links are paths inside the website's /masterclasses folder.
window.HOME = {
  // The slides at the top. Each one shows for 6 seconds, so keep the words short.
  // "name" is the small label above the heading. "look" is its colours, set in assets/style.css. "show" is what is drawn beside the words, in assets/app.js.
  hero: [
    { name: "About us", look: "blue-navy", title: "Learn tech. Start your career.", lead: "Tinitiate is a training company in Hyderabad and Texas. You can start with zero coding.", points: ["Start from the basics", "Learn by doing", "First 2 classes are free"], link: ["Book 2 free classes", "book"],
      show: "steps", steps: [["Learn the basics", "Start from zero", ["Python", "Git"]], ["Learn the tools", "Used in companies", ["React", "AWS", "OpenAI"]], ["Build projects", "Make things that work", "device-laptop"], ["Prepare for jobs", "Resume and interviews", "briefcase", "Your goal"]] },
    { name: "What we provide", look: "yellow-white", title: "35 courses in five areas", lead: "Start with basics like Python and SQL. Then choose the area you want to work in.", points: ["Tools that companies use", "Practice projects", "Help to prepare for jobs"], link: ["See all courses", "#courses"],
      show: "areas", areas: [
        ["Foundations", 9, ["Python", "Git", "OpenAPI"], "/courses/domain/foundational"],
        ["Artificial Intelligence", 9, ["OpenAI", "Claude", "LangChain"], "#ai"],
        ["Full Stack", 5, ["React", "Java", "Node.js"], "#full-stack"],
        ["Data Engineering", 8, ["AWS", "Databricks", "Snowflake"], "#data-engineering"],
        ["Data Governance", 4, ["Microsoft Purview", "Unity Catalog", "Apache Atlas"], "#data-governance"]] },
    { name: "Our instructors", look: "black-yellow", title: "Learn from IT experts", lead: "They explain each topic in simple words and show how it is used in a real job.", points: ["Simple teaching", "Examples from real work", "Ask any doubt in class"], link: ["Book 2 free classes", "book"],
      show: "team", team: [
        ["Venkata Bhattaram", "Lead Instructor and Enterprise Architect", "https://www.linkedin.com/in/venkata-bhattaram/", [["18+", "years in IT"], ["12+", "years of teaching"]]],
        ["Jay Kumsi", "Instructor", "https://www.linkedin.com/in/jayathirth-kumsi/", []]] },
    // These three projects are explained on the course pages
    { name: "Your projects", look: "sky-blue", title: "Build real projects", lead: "You make things that really work, not only notes. Then you show them in your interview.", points: ["Write the code yourself", "See it working", "Add it to your resume"], link: ["Choose a course", "#courses"],
      show: "projects", projects: [
        { name: "Online shop", text: "A website where people can buy things.", course: ["Full Stack", "#full-stack"], shop: ["assets/hero/chair.svg", "\u20b912,999", "Add to cart"] },
        { name: "AI chatbot", text: "Ask a question. It finds the answer in your PDF files.", course: ["AI", "#ai"], chat: ["How many leave days do I get?", "You get 24 days a year."] },
        { name: "Daily sales report", text: "It shows a company how much it sold today.", course: ["Data Engineering", "#data-engineering"], report: ["Sales today", "\u20b984,500", [["Chairs", "\u20b952,000"], ["Lamps", "\u20b932,500"]]] }] },
    { name: "Job help", look: "blue-sky", title: "Get ready for your job", lead: "We help you with every step, from writing your resume to talking with HR.", points: ["Resume and LinkedIn help", "Mock interviews", "16 free job guides"], link: ["Open the job guides", "#job-readiness"],
      show: "profile", person: "Your Name", role: "Python and AI developer",
      resume: ["Resume", [["Projects", "AI chatbot", "Answers questions from PDF files."], ["", "Online shop", "Product, cart and order pages."], ["Skills", "", "Python, SQL, React, Git"], ["Education", "B.Tech, Computer Science", "2022 to 2026"]]],
      linkedin: ["LinkedIn profile", "Hyderabad, India", "Open to work", ["Python", "SQL", "React"]],
      interview: ["Mock interview", "Tell me about your project.", "Good answer"] }
  ],

  courses: { title: "What do you want to learn?", lead: "Open a course to see its jobs, salary, roadmap and a sample class.",
    // Courses in each area, from the courses page of the website
    counts: { "ai": 9, "full-stack": 5, "data-engineering": 8, "data-governance": 4 },
    first: { title: "New to coding? Start here.", text: "Foundation courses teach you from zero. Finish one, then choose any course below.", count: 9, link: "/courses/domain/foundational",
      items: [["Python", "/courses/Python"], ["SQL", "/courses/sql-language-course"], ["Data structures", "/courses/data-structures"], ["APIs", "/courses/apis"]] },
    all: ["See all 35 courses", "/courses"] },

  jobs: { title: "Job readiness and placement assistance", lead: "16 free guides that take you from your resume to your offer letter. Read them in this order.",
    all: "placement-assistance/index.html",
    // Keep the same number of guides in every group, so the section stays even
    phases: [
      ["Get ready", "Make a good profile", [["Write your resume", "resume-prep"], ["Write a cover letter", "cover-letters"], ["LinkedIn and Naukri profile", "linkedin-naukri"], ["Communication skills", "communication-skills"]]],
      ["Get shortlisted", "Apply and clear the tests", [["Apply for jobs", "job-applications"], ["Find off-campus jobs", "off-campus-jobs"], ["Aptitude and coding tests", "aptitude-coding"], ["Group discussion", "group-discussion"]]],
      ["Face the interview", "Practise, then go", [["Practise speaking aloud", "../communication-skill-prep/index"], ["Prepare for the interview", "interview-prep"], ["One day before", "before-interview"], ["During the interview", "during-interview"]]],
      ["Handle the offer", "Finish strong", [["HR round and salary talk", "hr-round-salary"], ["After the interview", "after-interview"], ["Handle competition", "handling-competition"], ["Confidence and mindset", "confidence-mindset"]]]
    ] },

  lessons: { title: "Technology masterclasses, free to open", lead: "Self-paced lessons that run in your browser. No sign-up.",
    // Group name, course page it belongs to (or ""), then [name, short text, link, logo or line icon, tag]
    groups: [
      ["AI", "ai", [
        ["AI MasterClass", "Foundation models, RAG and agents in one path", "ai/index.html", "OpenAI", "Start here"],
        ["Agentic Development", "Agents, loops and multi-agent swarms", "agentic-development/index.html", "MCP"],
        ["LangGraph", "Agents that remember, with MCP and RAG", "ai/langgraph/index.html", "LangGraph"],
        ["CrewAI", "Teams of agents with different roles", "ai/crewai/index.html", "CrewAI"],
        ["AWS Bedrock", "Foundation models and agents on AWS", "ai/aws-bedrock/index.html", "AWS Bedrock"],
        ["AWS Strands", "Agents with the Strands SDK", "ai/aws-strands/index.html", "AWS"],
        ["Azure Foundry", "Build and run AI apps on Azure", "ai/azure-foundry/index.html", "Azure Foundry"],
        ["Claude SDK", "Tool use, MCP and agents with Claude", "ai/claude-sdk/index.html", "Claude"],
        ["Gemini ADK", "Google's Agent Development Kit", "ai/google-gemini-sdk/index.html", "Gemini"]]],
      ["AI foundations", "ai", [
        ["AI Developer Course", "From AI basics to agents, step by step", "automation-ml-ai-agentic/index.html", "Hugging Face", "Start here"],
        ["Artificial Intelligence", "What AI is and how it works", "automation-ml-ai-agentic/ai.html", "TensorFlow"],
        ["Machine learning", "Models, training and evaluation", "automation-ml-ai-agentic/ml.html", "scikit-learn"],
        ["Generative AI", "LLMs, prompts and embeddings", "automation-ml-ai-agentic/genai.html", "OpenAI"],
        ["AI agents", "Agents that plan and use tools", "automation-ml-ai-agentic/agents.html", "LangChain"],
        ["Agentic loops", "Plan, act, observe, repeat", "automation-ml-ai-agentic/agentic-loops.html", "LangGraph"],
        ["Automation", "RPA and workflows", "automation-ml-ai-agentic/automation.html", "Airflow"],
        ["Interactive demo lab", "Try AI and automation yourself", "automation-ml-ai-agentic/demo.html", "Jupyter", "Lab"]]],
      ["Full stack", "full-stack", [
        ["Full Stack Architecture", "How enterprise systems fit together", "full-stack/index.html", "Node.js", "Start here"],
        ["Node.js, React and Next.js", "React 19 and the App Router", "full-stack/nodejs-react-nextjs/index.html", "React"],
        ["Java Spring Boot", "Spring Boot 3 and microservices", "full-stack/java-fullstack/index.html", "Java"],
        ["Python FastAPI", "Fast, modern APIs", "full-stack/python-fastapi/index.html", "FastAPI"],
        ["C# and .NET 8", "Enterprise apps on .NET", "full-stack/dotnet-csharp/index.html", "C# and .NET"]]],
      ["Data engineering", "data-engineering", [
        ["Data Engineering", "Pipelines and lakehouses end to end", "data-engineering/index.html", "Airflow", "Start here"],
        ["PySpark", "Process data at scale", "pyspark/index.html", "Spark"],
        ["Databricks", "Lakehouse with Delta and Unity Catalog", "databricks-dataengineering/index.html", "Databricks"],
        ["AWS Data Engineering", "S3, Glue, Athena and Redshift", "aws-dataengineering/index.html", "AWS"],
        ["Snowflake", "Cloud data warehouse workflows", "snowflake-dataengineering/index.html", "Snowflake"],
        ["Azure Data Engineering", "Data Factory, ADLS and Synapse", "azure-dataengineering/index.html", "Azure"],
        ["Pandas and Polars", "Work with data on your own laptop", "data-engineering/onprem-pandas-polars-sql/index.html", "pandas"],
        ["DuckDB", "Fast analytics in one file", "data-engineering/duckdb/index.html", "DuckDB"]]],
      ["Data governance", "data-governance", [
        ["Microsoft Purview", "Data map, lineage and stewardship", "data-governence/index.html", "Microsoft Purview", "Start here"],
        ["Unity Catalog", "One place to control data access", "data-governence/unity/index.html", "Unity Catalog"],
        ["Apache Atlas", "Open-source metadata and lineage", "data-governence/atlas/index.html", "Apache Atlas"],
        ["Purview scan sandbox", "Practise a data scan yourself", "data-governence/purview-sandbox/index.html", "Microsoft Purview", "Lab"]]],
      ["Foundations", "", [
        ["CS and software engineering", "The basics behind every tech career", "foundational/index.html", "VS Code", "Start here"],
        ["Python", "Learn Python from zero", "foundational/python/index.html", "Python", "Videos"],
        ["SQL", "PostgreSQL from zero", "foundational/sql/index.html", "PostgreSQL"],
        ["Data structures", "Algorithms and complexity", "foundational/data-structures/index.html", "Data structures"],
        ["OOP and SOLID", "Clean object-oriented design", "foundational/oop/index.html", "OOP and SOLID"],
        ["Design patterns", "Classic patterns in modern code", "foundational/design-patterns/index.html", "Design patterns"],
        ["APIs", "REST, GraphQL, gRPC and more", "foundational/apis/index.html", "OpenAPI"],
        ["Authentication", "OAuth, OIDC and access control", "foundational/authentication/index.html", "OAuth"],
        ["Microservices", "Distributed, event-driven systems", "foundational/microservices/index.html", "Microservices"]]]
    ] }
};
