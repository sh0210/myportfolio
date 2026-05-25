export const SITE_URL = "https://sharayupatil.vercel.app";

export const CONTACT = {
  name: "Sharayu Patil",
  email: "sharayupatil67345@gmail.com",
  linkedin: "https://www.linkedin.com/in/sharayu02/",
  github: "https://github.com/sh0210",
};

export const NAV_LINKS = [
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Dashboard", id: "dashboard" },
  { label: "Tech Stack", id: "techstack" },
  { label: "Education", id: "education" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export const SKILLS = [
  { name: "SQL Analytics", icon: "🗄️", level: 90 },
  { name: "Power BI", icon: "📊", level: 85 },
  { name: "Python (Pandas/NumPy)", icon: "🐍", level: 82 },
  { name: "Excel & Advanced Analytics", icon: "📋", level: 92 },
  { name: "Data Visualization", icon: "📈", level: 88 },
  { name: "Business Intelligence", icon: "💡", level: 84 },
  { name: "EDA & Statistics", icon: "🔬", level: 80 },
  { name: "KPI Reporting", icon: "🎯", level: 87 },
  { name: "Dashboard Development", icon: "🖥️", level: 85 },
  { name: "Predictive Analytics", icon: "🔮", level: 75 },
];

export const PROJECTS = [
  {
    title: "E-Commerce Sales Performance Dashboard",
    description:
      "End-to-end sales analytics pipeline analyzing 50K+ transaction records. Built interactive Power BI dashboard tracking revenue trends, category performance, and customer segmentation. Identified revenue leakage patterns in Q3 through cohort analysis.",
    tags: ["Power BI", "SQL", "Python", "DAX"],
    type: "Business Intelligence",
    color: "#63B3ED",
    metrics: ["50K+ Records", "Cohort Analysis", "12 KPIs"],
    icon: "📦",
    github: "https://github.com/sh0210",
  },
  {
    title: "Customer Churn Prediction & Analysis",
    description:
      "Exploratory data analysis on telecom dataset to uncover churn drivers. Applied logistic regression and feature importance ranking using scikit-learn. Visualized churn patterns across tenure, contract type, and usage segments.",
    tags: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
    type: "Predictive Analytics",
    color: "#9F7AEA",
    metrics: ["5K+ Customers", "15 Features", "EDA Pipeline"],
    icon: "📉",
    github: "https://github.com/sh0210",
  },
  {
    title: "HR Workforce Analytics Report",
    description:
      "Comprehensive SQL-based workforce analysis covering headcount trends, attrition rates, and department performance. Automated monthly reporting pipeline in Excel with dynamic pivot tables and conditional formatting.",
    tags: ["SQL", "Excel", "Pivot Tables", "VBA"],
    type: "SQL Analytics",
    color: "#76E4F7",
    metrics: ["Monthly Reports", "8 Departments", "Automated"],
    icon: "👥",
    github: "https://github.com/sh0210",
  },
  {
    title: "Financial KPI Tracker — Excel Model",
    description:
      "Dynamic Excel financial model tracking key performance indicators across revenue, cost, and margin dimensions. Built with named ranges, data validation, and automated charts updating from a single data-entry sheet.",
    tags: ["Excel", "KPI Modeling", "Charts", "Formulas"],
    type: "KPI Reporting",
    color: "#F6AD55",
    metrics: ["30+ KPIs", "Dynamic Model", "Auto Charts"],
    icon: "💰",
    github: "https://github.com/sh0210",
  },
  {
    title: "Retail Inventory Optimization Study",
    description:
      "Python-based EDA on inventory datasets to identify overstock and stockout patterns. Computed reorder points using historical demand data and visualized seasonal trends with seaborn. Delivered actionable reorder recommendations.",
    tags: ["Python", "Seaborn", "Pandas", "EDA"],
    type: "Exploratory Analysis",
    color: "#68D391",
    metrics: ["12 Months Data", "Seasonal Trends", "EDA"],
    icon: "🏪",
    github: "https://github.com/sh0210",
  },
  {
    title: "Marketing Campaign Performance Analysis",
    description:
      "SQL queries and Power BI visuals analyzing multi-channel marketing campaign effectiveness. Tracked CTR, conversion rates, and ROI across email, social, and paid channels. Identified highest-performing audience segments.",
    tags: ["Power BI", "SQL", "DAX", "Analytics"],
    type: "Marketing Analytics",
    color: "#FC8181",
    metrics: ["4 Channels", "ROI Analysis", "Segmentation"],
    icon: "📣",
    github: "https://github.com/sh0210",
  },
];

export const TECH = [
  { name: "Python", category: "Analytics", icon: "🐍" },
  { name: "SQL", category: "Database", icon: "🗄️" },
  { name: "Power BI", category: "BI Tool", icon: "📊" },
  { name: "Microsoft Excel", category: "Analytics", icon: "📋" },
  { name: "Pandas", category: "Library", icon: "🐼" },
  { name: "NumPy", category: "Library", icon: "🔢" },
  { name: "Matplotlib", category: "Visualization", icon: "📈" },
  { name: "Seaborn", category: "Visualization", icon: "🎨" },
  { name: "Scikit-learn", category: "ML", icon: "🤖" },
  { name: "Jupyter Notebook", category: "IDE", icon: "📓" },
  { name: "MySQL", category: "Database", icon: "🐬" },
  { name: "PostgreSQL", category: "Database", icon: "🐘" },
  { name: "DAX", category: "Analytics", icon: "💫" },
  { name: "Power Query", category: "ETL", icon: "🔄" },
  { name: "Git & GitHub", category: "Version Control", icon: "🔀" },
  { name: "Google Sheets", category: "Analytics", icon: "📗" },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Dr. Babasaheb Ambedkar Marathwada University",
    year: "2022 – 2025",
    location: "Maharashtra, India",
    icon: "🎓",
    highlights: [
      "Relevant coursework: Database Management, Statistics, Data Structures",
      "Final year project: Data Analytics Dashboard",
    ],
  },
];

export const CERTS = [
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google / Coursera",
    year: "2024",
    icon: "🟦",
    color: "#63B3ED",
  },
  {
    title: "Microsoft Power BI Data Analyst",
    issuer: "Microsoft Learn",
    year: "2024",
    icon: "🟪",
    color: "#9F7AEA",
  },
  {
    title: "SQL for Data Science",
    issuer: "UC Davis / Coursera",
    year: "2023",
    icon: "🟩",
    color: "#68D391",
  },
  {
    title: "Python for Everybody",
    issuer: "University of Michigan / Coursera",
    year: "2023",
    icon: "🟨",
    color: "#F6AD55",
  },
];

export const WORKFLOW = [
  {
    step: "01",
    title: "Define the Question",
    desc: "Clarify business objective and success metrics before touching data.",
    icon: "❓",
  },
  {
    step: "02",
    title: "Collect & Clean Data",
    desc: "Source, validate, and clean datasets using SQL, Python, or Excel.",
    icon: "🧹",
  },
  {
    step: "03",
    title: "Explore & Analyze",
    desc: "Run EDA, compute statistics, identify patterns, outliers, and trends.",
    icon: "🔬",
  },
  {
    step: "04",
    title: "Visualize Insights",
    desc: "Build clear charts, dashboards, and Power BI reports for stakeholders.",
    icon: "📊",
  },
  {
    step: "05",
    title: "Communicate Findings",
    desc: "Deliver actionable recommendations backed by data-driven storytelling.",
    icon: "📢",
  },
];

export const BAR_DATA = [
  { label: "Q1", val: 58 },
  { label: "Q2", val: 74 },
  { label: "Q3", val: 61 },
  { label: "Q4", val: 83 },
  { label: "Q5", val: 69 },
  { label: "Q6", val: 77 },
  { label: "Q7", val: 91 },
  { label: "Q8", val: 65 },
];

// Realistic Kaggle / Power BI portfolio demo dataset metrics
// Source: E-Commerce Sales Analysis — sample dataset (5,126 records)
export const DASHBOARD_KPIS = [
  { label: "Sales Records", value: "5,126", note: "Demo Dataset", up: true },
  { label: "Avg Order Value", value: "₹1,460", note: "across 4 regions", up: true },
  { label: "Profit Margin", value: "18.4%", note: "sample period", up: true },
  { label: "Cart Abandon Rate", value: "68.2%", note: "industry avg ~70%", up: false },
];
