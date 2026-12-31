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
    title: "Ten steps from your first query to a full data platform",
    pick: "Choose your platform", // shown above the choices
    // Each step: [name, one plain line, what you learn, logos, free lesson]. Steps 1 to 3 are Basics, 4 to 7 Core skills, 8 to 10 Job ready
    roads: [
      { name: "AWS", logo: "AWS", steps: [
        ["SQL and Python", "The two languages every data job asks for, taught from zero.", ["Joins, window functions and CTEs", "Python for files and APIs", "Linux and Git basics"], ["PostgreSQL", "Python", "Git"], "foundational/sql/index.html"],
        ["Cloud basics", "Find your way around AWS and keep it secure.", ["Regions and networks", "Users, roles and permissions", "Budgets and tags"], ["AWS", "IAM"], "aws-dataengineering/index.html"],
        ["S3 data lake", "Store raw and clean data in an organised way.", ["Raw, curated and analytics layers", "Partitions and Parquet files", "Storage classes to save money"], ["S3 storage", "Parquet"], "pyspark/cloud-storage.html"],
        ["Bring data in", "Copy databases and catch live events.", ["Database copy with DMS", "Live streams with Kinesis", "Managed Kafka"], ["Kinesis", "Kafka"], "aws-dataengineering/index.html"],
        ["AWS Glue", "Clean and transform data without managing servers.", ["Crawlers and the Data Catalog", "Spark ETL jobs", "Loading only what is new"], ["Glue", "Spark"], "aws-dataengineering/index.html"],
        ["Big data and streams", "Process more data than one machine can hold.", ["Spark on EMR", "Streaming with Flink", "Small jobs on Lambda"], ["Spark", "Flink", "Lambda"], "pyspark/cluster-architecture.html"],
        ["Query and report", "Answer questions and build dashboards.", ["Athena on the lake", "Redshift warehouse", "QuickSight dashboards"], ["Athena", "Redshift", "QuickSight"], "pyspark/mpp-warehouses.html"],
        ["Schedule and automate", "Run it every night without touching it.", ["Step Functions and Airflow", "Event triggers", "Infrastructure as code"], ["Step Functions", "Airflow", "Terraform"], "aws-dataengineering/demo.html"],
        ["Security and cost", "Control who sees what, and what it costs.", ["Row and column access", "Encryption and audit logs", "Cutting the bill"], ["Lake Formation", "IAM"], "data-governence/index.html"],
        ["Capstone project", "A live lakehouse on AWS, end to end.", ["Database changes flow into the lake", "Athena, Redshift and a dashboard", "Deployed from code"], ["Glue", "Athena", "Terraform"], "aws-dataengineering/index.html"]
      ] },
      { name: "Azure", logo: "Azure", steps: [
        ["SQL and Python", "The two languages every data job asks for, taught from zero.", ["Joins, window functions and CTEs", "Python for files and APIs", "Linux and Git basics"], ["PostgreSQL", "Python", "Git"], "foundational/sql/index.html"],
        ["Cloud basics", "Find your way around Azure and keep it secure.", ["Subscriptions and resource groups", "Identity with Entra ID", "Budgets and tags"], ["Azure", "Entra ID"], "azure-dataengineering/index.html"],
        ["Data Lake Storage", "Store raw and clean data in an organised way.", ["Folders and containers", "Access rules", "Storage tiers to save money"], ["ADLS", "Parquet"], "pyspark/cloud-storage.html"],
        ["Data Factory", "Move data between systems with pipelines.", ["Copying from many sources", "Parameters and loops", "Schedules and triggers"], ["Data Factory", "Microsoft Fabric"], "azure-dataengineering/demo.html"],
        ["Live data", "Handle events as they happen.", ["Event Hubs", "Stream Analytics", "Real-time data in Fabric"], ["Event Hubs", "Kafka"], "data-engineering/real-time.html"],
        ["Spark on Azure", "Process big data on Databricks or Fabric.", ["Choosing the right Spark", "Bronze, silver and gold layers", "Running jobs from Data Factory"], ["Databricks", "Spark", "Delta Lake"], "databricks-dataengineering/index.html"],
        ["Warehouse and reports", "Serve clean data to the business.", ["Synapse and Fabric Warehouse", "Querying files with SQL", "Power BI models"], ["Synapse", "Microsoft Fabric", "Power BI"], "pyspark/mpp-warehouses.html"],
        ["Load only what changed", "Keep tables fresh without reloading everything.", ["Change tracking in Azure SQL", "Incremental copies", "Keeping history"], ["Azure SQL", "Delta Lake"], "pyspark/streaming-cdc.html"],
        ["Governance and DevOps", "Make it safe, traceable and repeatable.", ["Purview scans and lineage", "Secrets in Key Vault", "Automatic deployments"], ["Microsoft Purview", "Key Vault", "Azure DevOps"], "data-governence/purview-sandbox/index.html"],
        ["Capstone project", "From Azure SQL to a Power BI report.", ["Changes flow into the lake", "Spark builds clean tables", "Lineage and secure deployment"], ["Data Factory", "Databricks", "Power BI"], "azure-dataengineering/index.html"]
      ] },
      { name: "Databricks", logo: "Databricks", steps: [
        ["SQL and Python", "The two languages every data job asks for, taught from zero.", ["Joins, window functions and CTEs", "Python for files and APIs", "Linux and Git basics"], ["PostgreSQL", "Python", "Git"], "foundational/sql/index.html"],
        ["Spark basics", "Understand how one job runs on many machines.", ["Drivers, executors and partitions", "DataFrames and Spark SQL", "What makes a job slow"], ["Spark"], "pyspark/cluster-architecture.html"],
        ["The workspace", "Notebooks, compute and Git in one place.", ["Notebooks and Git folders", "Choosing compute", "Turning things off to save money"], ["Databricks", "Git"], "databricks-dataengineering/index.html"],
        ["Delta Lake", "Tables on a data lake that you can trust.", ["Safe updates and merges", "Going back in time", "Keeping tables fast"], ["Delta Lake"], "data-engineering/data-lakehouse.html"],
        ["Auto Loader", "Pick up new files as they arrive.", ["Loading only new files", "Handling changed columns", "Reading from Kafka"], ["Databricks", "Kafka"], "databricks-dataengineering/index.html"],
        ["Bronze, silver, gold", "Turn raw data into tables people can use.", ["Rules for each layer", "Declarative pipelines", "Dropping or fixing bad rows"], ["Databricks", "Delta Lake"], "data-engineering/data-lakehouse.html"],
        ["Streaming and changes", "Keep tables up to date all day.", ["Structured Streaming", "Late data and checkpoints", "Change data capture"], ["Spark", "Kafka"], "pyspark/streaming-cdc.html"],
        ["Unity Catalog", "Control access to all data from one place.", ["Catalogs, schemas and grants", "Row filters and masks", "Automatic lineage"], ["Unity Catalog"], "data-governence/unity/index.html"],
        ["Jobs and tuning", "Run it on schedule, fast and cheaply.", ["Scheduled jobs with retries", "Deploying with Asset Bundles", "Fixing slow Spark jobs"], ["Databricks", "GitHub Actions"], "pyspark/shuffle-tuning-qna.html"],
        ["Capstone project", "A streaming lakehouse with a dashboard.", ["Kafka and files into bronze", "Quality checks up to gold", "Access rules, lineage and a dashboard"], ["Databricks", "Kafka", "Unity Catalog"], "databricks-dataengineering/demo.html"]
      ] },
      { name: "Snowflake", logo: "Snowflake", steps: [
        ["SQL and Python", "The two languages every data job asks for, taught from zero.", ["Joins, window functions and CTEs", "Python for files and APIs", "Linux and Git basics"], ["PostgreSQL", "Python", "Git"], "foundational/sql/index.html"],
        ["Snowflake basics", "How Snowflake stores and runs things.", ["Storage, compute and services", "Roles, databases and schemas", "How you are billed"], ["Snowflake"], "snowflake-dataengineering/index.html"],
        ["Compute and cost", "Get speed without a surprise bill.", ["Choosing a warehouse size", "Automatic suspend and resume", "Budgets and monitors"], ["Snowflake"], "snowflake-dataengineering/warehouses.html"],
        ["Loading data", "Bring files in, once or all day long.", ["Stages for S3 and Azure", "COPY INTO", "Snowpipe for new files"], ["Snowflake", "S3 storage"], "snowflake-dataengineering/tables.html#load-cloud"],
        ["Speed", "Find out why a query is slow and fix it.", ["Micro-partitions", "Clustering and caches", "Reading a query profile"], ["Snowflake"], "snowflake-dataengineering/internals.html"],
        ["Modelling", "Shape data for reports, including JSON.", ["Working with JSON", "Star schemas", "Keeping history"], ["Snowflake"], "snowflake-dataengineering/tables.html"],
        ["Pipelines", "Tables that refresh themselves.", ["Streams and tasks", "Dynamic Tables", "Snowpark and dbt"], ["Snowflake", "dbt", "Python"], "snowflake-dataengineering/features.html#dynamic-tables"],
        ["Recovery", "Undo mistakes and copy data in seconds.", ["Time Travel", "Bringing back a dropped table", "Zero-copy clones"], ["Snowflake"], "snowflake-dataengineering/features.html#time-travel"],
        ["Governance and sharing", "Protect data and share it safely.", ["Role design", "Masking and row rules", "Secure data sharing"], ["Snowflake"], "snowflake-dataengineering/interview-qna.html"],
        ["Capstone project", "A pipeline that refreshes itself, with a dashboard.", ["Files flow in from S3", "Masked personal data", "A Streamlit dashboard"], ["Snowflake", "Streamlit", "dbt"], "snowflake-dataengineering/demo.html"]
      ] },
      { name: "Open source", logo: "Spark", steps: [
        ["SQL and Python", "The two languages every data job asks for, taught from zero.", ["Joins, window functions and CTEs", "Python for files and APIs", "Linux and Git basics"], ["PostgreSQL", "Python", "Git"], "foundational/sql/index.html"],
        ["Docker data lab", "Run a whole data platform on your laptop.", ["Containers and networks", "One file starts everything", "Sharing memory between tools"], ["Docker"], "data-engineering/index.html"],
        ["Databases", "Know the systems your data comes from.", ["PostgreSQL and MySQL design", "Documents in MongoDB", "When to use Redis"], ["PostgreSQL", "MongoDB", "Redis"], "data-engineering/db-explainer.html"],
        ["Storage and formats", "A cloud-style data lake, on your machine.", ["MinIO, which works like S3", "Parquet, Avro and ORC", "Delta Lake and Iceberg tables"], ["MinIO", "Parquet", "Delta Lake"], "pyspark/cloud-storage.html"],
        ["PySpark", "Process data that is too big for one computer.", ["DataFrames and Spark SQL", "Joins and shuffles", "Updating tables safely"], ["Spark"], "pyspark/index.html"],
        ["Change data capture", "Copy every database change as it happens.", ["Reading the database log", "Debezium and Kafka Connect", "Handling changed columns"], ["Kafka", "PostgreSQL"], "pyspark/streaming-cdc.html"],
        ["Kafka and live data", "Handle events as they happen.", ["Topics, partitions and consumers", "Spark Structured Streaming", "Failed messages"], ["Kafka", "Flink"], "data-engineering/real-time.html"],
        ["Airflow and Trino", "Schedule pipelines and query everything.", ["Airflow workflows and retries", "Trino across many sources", "Lineage"], ["Airflow", "Trino"], "data-engineering/batch-loading.html"],
        ["Quality and monitoring", "Know something is wrong before users do.", ["Data quality checks", "Dashboards and alerts", "Automatic tests on GitHub"], ["GitHub Actions", "Superset"], "data-engineering/batch-loading.html"],
        ["Capstone project", "A real-time lakehouse on your laptop.", ["From PostgreSQL to dashboard, live", "Monitoring and tests", "A demo and diagram for your portfolio"], ["Kafka", "Spark", "Superset"], "data-engineering/data-lakehouse.html"]
      ] },
      { name: "dbt", logo: "dbt", steps: [
        ["SQL and Python", "The two languages every data job asks for, taught from zero.", ["Joins, window functions and CTEs", "Python for files and APIs", "Linux and Git basics"], ["PostgreSQL", "Python", "Git"], "foundational/sql/index.html"],
        ["Data modelling", "Shape tables so reports are easy.", ["Facts and dimensions", "What one row means", "Where dbt fits"], ["PostgreSQL"], "data-engineering/data-warehouse.html"],
        ["Set up dbt", "Create a project and connect a warehouse.", ["dbt Core and dbt Cloud", "Connecting DuckDB or Snowflake", "Development and production"], ["dbt", "DuckDB"], "data-engineering/duckdb/index.html"],
        ["Sources and staging", "Clean raw tables in small, clear steps.", ["Declaring sources", "Light clean-up models", "Linking models with ref()"], ["dbt"], "data-engineering/batch-loading.html"],
        ["Incremental models", "Process only new rows.", ["Views, tables and incremental", "Choosing by cost and freshness", "Full refreshes"], ["dbt", "Snowflake"], "data-engineering/data-warehouse.html"],
        ["Testing", "Prove your numbers are right.", ["Built-in tests", "Unit tests", "What to do when a test fails"], ["dbt"], "data-engineering/batch-loading.html"],
        ["Macros and packages", "Write a rule once and reuse it.", ["Jinja basics", "Your own macros", "Popular packages"], ["dbt", "Python"], "data-engineering/index.html"],
        ["Snapshots and history", "See what a record looked like last month.", ["Tracking changes over time", "Small reference files", "Late data"], ["dbt"], "data-engineering/data-warehouse.html"],
        ["Deployment", "Ship changes safely as a team.", ["Automatic checks on each change", "Scheduled runs", "Documentation and shared metrics"], ["GitHub Actions", "Airflow"], "data-engineering/batch-loading.html"],
        ["Capstone project", "A tested analytics project for an online shop.", ["From raw orders to reports", "Customer history", "Automatic tests and a dashboard"], ["dbt", "Snowflake", "DuckDB"], "snowflake-dataengineering/index.html"]
      ] }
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
    title: "Try two classes free, then decide"
  }
});
