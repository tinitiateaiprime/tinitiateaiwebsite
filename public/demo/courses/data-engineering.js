COURSE("data-engineering", {
  name: "Data Engineering",
  card: "Build the systems that collect, clean and move a company's data.",
  colour: "blue",          // blue, yellow, black or sky
  picture: "data",         // data, ai, fullstack, governance or arrow

  // 1. Why are you here today?
  welcome: {
    title: "Every app you use runs on data. Someone has to build the pipes.",
    lead: "Food orders, payments, cab rides: each one creates data that is messy and scattered. Data engineers turn it into something a company can trust.",
    points: ["Whether the jobs are real", "Whether you can get one, and how hard it is", "What you will learn and how a class feels"]
  },

  // 2. Are there really jobs?
  jobs: {
    title: "Data engineering's share of tech jobs nearly doubled in 3 months",
    figure: "7.7%",
    figureText: "of tech job posts in India were for data engineers in October 2026, up from 4.3% in July.",
    chart: "Share of 18,752 tech job posts in India",
    unit: "%",
    bars: [["Software engineer", 20.3], ["Data analyst", 13.5], ["DevOps", 9.0], ["Data engineer", 7.7, true], ["Testing (QA)", 6.7], ["Full stack", 5.0]],
    note: "Of the data engineer posts, 45% asked for SQL and 43% for Python. You start with both.",
    // Logos shown under the chart: a few words, then the names. Pictures come from assets/icons.js
    sources: [["Job posts from", "LinkedIn", "Naukri"], ["Study by", "PrepNPlaced"], ["Reported by", "Careers360"]],
    // Where the numbers come from. For your team only, not shown on the page
    source: "PrepNPlaced study, reported by Careers360, October 2026",
    url: "https://news.careers360.com/tech-hiring-india-2026-entry-senior-level-jobs-data-engineering-share-doubles-freshers-experienced-linkedin-naukri-job-posting",
    roles: ["Data Engineer", "Data Platform Engineer", "ETL Developer", "Data Governance Analyst"],
    hiring: "Most job posts: Wipro, Larsen & Toubro, NTT DATA",
    salary: [["Fresher", 5.2, 5.2], ["1 to 3 years", 7.5, 8.3], ["3 to 6 years", 11.3, 12.5], ["6 to 9 years", 17.5, 19.4]], // from, to, in lakh per year
    salaryFrom: ["AmbitionBox", "PayScale"],
    salaryNote: "Averages from salaries people reported.",
    // Where the numbers come from. For your team only, not shown on the page
    salarySources: [["AmbitionBox, December 2026", "https://futuremindsaiacademy.com/blog/data-engineer-salary-in-india"], ["PayScale for freshers", "https://www.masaischool.com/resources/data-engineer-salary-in-india"]]
  },

  // 3. What are my chances, and how tough is the work?
  // Chance ratings: "Easy to enter", "Fair chance", "Needs strong practice", "Tough to enter"
  // Work ratings: "Light", "Moderate", "Heavy"
  chances: {
    title: "A fair chance if you practise, and steady work once you are in",
    people: [
      ["Fresher", "Needs strong practice", "Solid SQL and two finished projects help you stand out."],
      ["Non-IT student", "Needs strong practice", "Give yourself some extra time for the basics. Excel or reporting experience is a good base."],
      ["Working in IT", "Fair chance", "Testing, support, SQL and BI people already know half the vocabulary."]
    ],
    checks: ["Can you write SQL without help?", "Can you explain a pipeline you built?", "Can you find out why data is wrong?"],
    work: [
      ["Learning the basics", "Moderate", "SQL reads like English. Most people settle in after a few weeks of daily practice."],
      ["Daily pressure", "Moderate", "Mornings can be tense if a night job failed. Good checks and alerts reduce that."],
      ["Keeping up with tools", "Heavy", "Tools change often, but the ideas under them stay the same."]
    ]
  },

  // 4. What is this course, and can I learn it without coding?
  course: {
    title: "Think of a city's water supply, but for data",
    simple: [
      ["Collect", "Water comes from many rivers. Data comes from apps, websites and files.", "droplet"],
      ["Clean", "It is filtered before anyone drinks it. Data is checked, fixed and organised.", "filter"],
      ["Deliver", "It reaches every home on time. Data reaches reports, teams and AI systems.", "home"]
    ],
    codingAnswer: "Yes, you can start with no coding. We teach it step by step.",
    coding: "You will write SQL and Python, both taught from zero. It is mostly short, readable instructions to data, not building large apps.",
    suits: ["You like finding out why numbers don't match", "You enjoy order and puzzles", "You want to work behind the scenes"],
    notFor: "If you mainly want to design screens, look at Full Stack."
  },

  // 5. What will I learn?
  topics: {
    title: "Nine steps from your first query to a full data platform",
    stages: [
      ["Basics", [
        ["SQL", "Ask questions of a database and get answers.", ["Database and schema basics", "Creating tables", "Adding and changing data", "Analytical queries"]],
        ["Python", "Write small programs that handle data for you.", ["Variables and operators", "Collections and strings", "Functions", "Handling errors"]]
      ]],
      ["Core skills", [
        ["Data Engineering MasterClass", "See how all the parts of a data platform fit together.", ["Data lakes and warehouses", "ETL and ELT", "Pipelines and orchestration", "Lakehouses"]],
        ["PySpark", "Process data that is too big for one computer.", ["Cluster architecture", "How Spark splits up work", "DAG execution"]],
        ["Databricks", "Use one workspace for storing and processing data.", ["Lakehouse architecture", "Delta Lake", "Unity Catalog"]]
      ]],
      ["Job ready", [
        ["AWS Data Engineering", "Build data platforms on Amazon's cloud.", ["S3 storage", "Glue", "Athena"]],
        ["Azure Data Engineering", "Do the same on Microsoft's cloud.", ["Data Factory and Data Lake Storage", "Synapse", "Microsoft Fabric"]],
        ["Snowflake", "Work with a popular cloud data warehouse.", ["Snowflake architecture", "Tables", "Loading data"]],
        ["Data Governance", "Keep the data safe, clear and trusted.", ["Data catalogs", "Lineage", "Access policies"]]
      ]]
    ],
    tools: ["Spark", "Databricks", "Snowflake", "Airflow", "Kafka", "dbt"]
  },

  // 6. How does a class feel?
  // Result types: table, chat, app
  demo: {
    tool: "SQL", // shown above the code
    title: "Let's fix a food delivery company's messy orders",
    lead: "The manager asks: which city sold the most today?",
    steps: [
      { say: "First, we look at the data. Can you spot three problems?",
        code: "SELECT * FROM orders;",
        result: { type: "table", head: ["Order", "City", "Amount"], rows: [["1001", "Hyderabad", "₹450"], ["1002", "Pune", "₹300"], ["1002", "Pune", "₹300"], ["1003", "hyderabad", "₹250"], ["1004", "", "₹150"], ["1005", "Pune", "₹200"]], mark: [2, 3, 4] },
        answer: "One order is there twice, one city has a small h, and one city is missing." },
      { say: "Next, we remove the order that was saved twice.",
        code: "SELECT DISTINCT * FROM orders;",
        result: { type: "table", head: ["Order", "City", "Amount"], rows: [["1001", "Hyderabad", "₹450"], ["1002", "Pune", "₹300"], ["1003", "hyderabad", "₹250"], ["1004", "", "₹150"], ["1005", "Pune", "₹200"]], mark: [1] },
        answer: "Six rows became five. One word, DISTINCT, did it." },
      { say: "Now we fix the city names and turn the amount into a number.",
        code: "SELECT DISTINCT order_id,\n  COALESCE(INITCAP(city), 'Unknown') AS city,\n  CAST(REPLACE(amount, '₹', '') AS INT) AS amount\nFROM orders;",
        result: { type: "table", head: ["Order", "City", "Amount"], rows: [["1001", "Hyderabad", "450"], ["1002", "Pune", "300"], ["1003", "Hyderabad", "250"], ["1004", "Unknown", "150"], ["1005", "Pune", "200"]], mark: [2, 3] },
        answer: "We don't guess the missing city. We label it, so someone can check." },
      { say: "Finally, we answer the manager's question.",
        code: "SELECT city, SUM(amount) AS sales\nFROM clean_orders\nGROUP BY city\nORDER BY sales DESC;",
        result: { type: "table", head: ["City", "Sales"], rows: [["Hyderabad", "700"], ["Pune", "500"], ["Unknown", "150"]], mark: [0] },
        answer: "Hyderabad, with ₹700. With the messy data, Pune would have looked like the winner." }
    ]
  },

  // 7. How will you help me get a job?
  jobHelp: {
    title: "You leave with real work to show in interviews",
    projects: [
      ["Daily sales pipeline", "Collect orders every night, clean them and update a report by morning.", ["Python", "Airflow", "dbt"]],
      ["Live delivery tracker", "Read events as they happen with Kafka and Spark.", ["Kafka", "Spark"]],
      ["Lakehouse for a shop", "Store and organise a year of data on Databricks or Snowflake.", ["Databricks", "Snowflake"]]
    ]
  },

  // 8. How do I start?
  start: {
    title: "Try two classes free, then decide",
    batches: [["Weekday batch", "[[Weekday start date and time]]"], ["Weekend batch", "[[Weekend start date and time]]"], ["Course fee", "[[Course fee]]"]]
  },

  // Things a mentor should check before students see the page
  review: ["Chance and work ratings in section 3", "Project ideas in section 7"]
});
