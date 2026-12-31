COURSE("data-governance", {
  name: "Data Governance",
  card: "Keep a company's data safe, clear and trusted.",
  colour: "sky",
  picture: "governance",

  welcome: {
    title: "Who can see your phone number? Someone has to decide.",
    lead: "Companies hold millions of names, numbers and payments. Data governance people decide who owns that data, who may see it and whether it can be trusted.",
    points: ["Whether the jobs are real", "Whether you can get one, and how hard it is", "What you will learn and how a class feels"]
  },

  jobs: {
    title: "A new privacy law is pushing companies to fix their data",
    figure: "13 May 2027",
    figureText: "is when companies must fully follow India's data protection rules (DPDP).",
    chart: "Highest fines under the law, in ₹ crore",
    unit: " crore", rupee: true,
    bars: [["Weak data security", 250, true], ["Not reporting a data leak", 200], ["Other violations", 50]],
    note: "This work has many job titles. Search for data steward, data quality and metadata roles too.",
    // Logos shown under the chart: a few words, then the names. Pictures come from assets/icons.js
    sources: [["Law explained by", "Fisher Phillips"]],
    // Where the numbers come from. For your team only, not shown on the page
    source: "Fisher Phillips guide to India's DPDP rules",
    url: "https://www.fisherphillips.com/en/insights/insights/indias-new-data-privacy-rules-are-here",
    roles: ["Data Governance Analyst", "Data Steward", "Data Quality Analyst", "Metadata Specialist"],
    hiring: "",
    salary: [["Data analyst, fresher", 3.5, 5.1], ["Data analyst, 1-3 yrs", 5.2, 5.7], ["Governance analyst", 6, 14], ["Data steward", 7, 16]], // from, to, in lakh per year
    salaryFrom: ["AmbitionBox", "Glassdoor"],
    salaryNote: "Data analyst is a common way in. The last two are typical ranges at all experience levels, from 43 and 61 people.",
    // Where the numbers come from. For your team only, not shown on the page
    salarySources: [["AmbitionBox, December 2026", "https://futuremindsaiacademy.com/blog/data-analyst-salary-in-india"], ["Glassdoor, analyst", "https://www.glassdoor.co.in/Salaries/data-governance-analyst-salary-SRCH_KO0,23.htm"], ["Glassdoor, steward, 2025", "https://www.glassdoor.co.in/Salaries/data-steward-salary-SRCH_KO0,12.htm"]]
  },

  chances: {
    title: "A good way into tech for people who know how a business works",
    people: [
      ["Fresher", "Needs strong practice", "Starting as a data analyst is a common way in, and SQL helps you get there."],
      ["Non-IT background", "Fair chance", "Banking, insurance, health or audit experience is a real advantage here."],
      ["Working with data", "Easy to enter", "If you know SQL or reporting, this is a natural next step."]
    ],
    checks: ["Can you explain a data rule in plain words?", "Can you trace where a number came from?", "Can you get two teams to agree?"],
    work: [
      ["Learning the basics", "Light", "The ideas are common sense. The tools are mostly screens, with some SQL."],
      ["Daily pressure", "Light", "It is steady work, and busier around audits."],
      ["Working with people", "Heavy", "You must persuade busy teams to follow rules. It gets easier once they see the benefit."]
    ]
  },

  course: {
    title: "Think of a well-run library",
    simple: [
      ["Catalogue", "Every book is listed, so anyone can find it. Every data table is listed too.", "books"],
      ["Rules", "Some shelves are open and some are locked. Data has access rules in the same way.", "lock"],
      ["Librarian", "Someone looks after each section. Every data set has an owner who answers for it.", "user-check"]
    ],
    codingAnswer: "Yes, mostly. You need far less coding here than in the other courses.",
    coding: "You will use basic SQL, taught from the start. Most of the work happens in tools with menus and in conversations with teams.",
    suits: ["You are careful and notice small mistakes", "You explain things clearly", "You want a tech career with less coding"],
    notFor: "If you want to build apps all day, look at Full Stack."
  },

  topics: {
    title: "Ten steps from reading a table to running data governance",
    // Each step: [name, one plain line, what you learn, logos, free lesson]. Steps 1 to 3 are Basics, 4 to 7 Core skills, 8 to 10 Job ready
    roads: [{ name: "Data Governance", steps: [
      ["SQL", "Read and check data yourself.", ["Databases, schemas and tables", "Finding and counting rows", "Joining tables"], ["PostgreSQL"], "foundational/sql/index.html"],
      ["Governance basics", "Learn the ideas every tool is built on.", ["The DAMA framework in plain words", "Data owner and data steward", "Business terms and technical terms"], [], "data-governence/index.html"],
      ["Privacy laws", "Know what companies must do with personal data.", ["GDPR, CCPA, HIPAA and India's DPDP", "Requests to see or delete data", "Audit records and how long to keep them"], [], "data-governence/index.html"],
      ["Catalogue and discovery", "Help people find the right data and understand it.", ["Scanning systems automatically", "A shared business glossary", "Tagging personal and payment data"], ["Microsoft Purview", "Apache Atlas"], "data-governence/purview-sandbox/index.html"],
      ["Lineage", "Trace any number back to where it began.", ["Following data through a pipeline", "Lineage for a single column", "What breaks if this table changes?"], ["Apache Atlas", "Unity Catalog"], "data-governence/atlas/index.html"],
      ["Data quality", "Catch wrong data before a report does.", ["What makes data good", "Automatic checks and rules", "Alerts when data drifts"], ["Python"], "data-governence/index.html"],
      ["Master data", "One correct record for each customer or product.", ["Matching and merging duplicates", "Choosing the golden record", "Hierarchies"], ["Databricks"], "data-governence/index.html"],
      ["Access and masking", "Show each person only what they need.", ["Access by role and by attribute", "Masking and tokenising", "Zero-trust access policies"], ["Unity Catalog", "Databricks"], "data-governence/unity/index.html"],
      ["Company platforms", "Work in the tools large companies use.", ["Microsoft Purview in practice", "How Collibra and Alation work", "Setting policies across tools"], ["Microsoft Purview", "Azure"], "data-governence/purview-sandbox/index.html"],
      ["Capstone project", "Set up governance for a sample company and defend it.", ["Owners, rules and service levels", "A practice privacy audit", "A presentation to leadership"], ["Microsoft Purview", "Unity Catalog"], "data-governence/index.html"]
    ] }],
    tools: ["SQL", "Microsoft Purview", "Unity Catalog", "Apache Atlas", "Databricks"]
  },

  demo: {
    tool: "SQL",
    title: "Let's protect a shop's customer list",
    lead: "The marketing team needs the list. Should they see everything?",
    steps: [
      { say: "First, we look at the table. Which columns are private?",
        code: "SELECT * FROM customers;",
        result: { type: "table", head: ["Name", "City", "Phone", "Spent"], rows: [["Asha", "Hyderabad", "90000 55501", "₹4,200"], ["Ravi", "Pune", "90000 55502", "₹1,850"], ["Meena", "Chennai", "90000 55503", "₹3,100"]], markCol: [0, 2] },
        answer: "Name and phone point to a real person. City and amount alone don't." },
      { say: "Next, we tag the private columns and name an owner.",
        code: "ALTER TABLE customers ALTER COLUMN name\n  SET TAGS ('type' = 'personal');\nALTER TABLE customers ALTER COLUMN phone\n  SET TAGS ('type' = 'personal');\n\nALTER TABLE customers\n  SET OWNER TO `sales-team`;",
        result: { type: "table", head: ["Column", "Tag", "Owner"], rows: [["Name", "Personal", "Sales team"], ["City", "General", "Sales team"], ["Phone", "Personal", "Sales team"], ["Spent", "General", "Sales team"]], mark: [0, 2] },
        answer: "Now everyone knows what is sensitive and who to ask." },
      { say: "Now we hide the phone number from anyone who doesn't need it.",
        code: "ALTER TABLE customers ALTER COLUMN phone\n  SET MASK hide_phone;",
        result: { type: "table", head: ["Name", "City", "Phone", "Spent"], rows: [["Asha", "Hyderabad", "••••• ••501", "₹4,200"], ["Ravi", "Pune", "••••• ••502", "₹1,850"], ["Meena", "Chennai", "••••• ••503", "₹3,100"]], markCol: [2] },
        answer: "Marketing sees this version. The sales team still sees the full number." },
      { say: "Last, we check where this data travels next.",
        code: "SELECT source_table_name, target_table_name\nFROM system.access.table_lineage\nWHERE source_table_name = 'customers';",
        result: { type: "table", head: ["From", "Goes to"], rows: [["customers", "monthly_report"], ["customers", "email_campaign"], ["customers", "old_backup"]], mark: [2] },
        answer: "Nobody remembered that old backup. Finding it is exactly what this job is for." }
    ],
    note: "All customers are made up, and the code is shortened."
  },

  jobHelp: {
    title: "You leave with a governance plan you can walk through",
    projects: [
      ["Data catalogue", "List a sample company's data, with a clear meaning and an owner for each table.", ["Microsoft Purview"]],
      ["Private data check", "Find personal data, tag it and set who may see it.", ["Unity Catalog"]],
      ["Lineage map", "Trace a number in a report back to where it began.", ["Apache Atlas"]]
    ]
  },

  start: {
    title: "Try two classes free, then decide"
  }
});
