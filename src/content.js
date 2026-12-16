// Every fact here comes from the approved resume and Joaquin's answers of 2026-12-15.

export const EMAIL = 'samson.joaquinpaulo@gmail.com';
export const RESUME = '/Joaquin-Paulo-Samson-Resume.pdf';
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/jps07/',
  github: 'https://github.com/jpsam07',
  datacamp: 'https://www.datacamp.com/portfolio/joaquinsamson',
};

export const results = [
  { figure: '38%', label: 'faster disclosure workflow at Nasdaq' },
  { figure: '15 hrs', label: 'of manual work saved every month' },
  { figure: 'Cum laude', label: 'BS Computer Engineering, 1.5 GWA' },
];

export const openTo = {
  roles: 'Data Engineer, automation, AI and app developer roles',
  where: 'On-site or hybrid in Metro Manila and Bulacan, or remote from the Philippines',
};

export const roles = [
  {
    years: '2025 to now',
    title: 'Data Engineer',
    org: 'Nasdaq',
    place: 'Taguig',
    current: true,
    points: [
      'Automated a key disclosure workflow in VBA. It now runs 38% faster and saves 15 hours of manual work a month, measured by users timing runs before and after.',
      'Built Windows desktop apps in Python (PySide6) and C# (.NET 10, Avalonia) with SQLite to automate analyst workflows. One moves disclosure files on a shared network server to the right folders by their file name conventions.',
      'Migrated a legacy VBA system to Python and SQLite.',
      'Maintain and extend the team’s automation suite with GitHub Copilot and an internal generative AI platform, reviewing and testing all generated code.',
    ],
  },
  {
    years: '2024',
    title: 'Automation Systems Developer',
    org: 'IT Prime Solutions Provider Corp.',
    place: 'Taguig',
    points: [
      'Turned requirements from knowledge-transfer sessions into tested Excel VBA automations.',
      'Presented automations to stakeholders and revised them based on their feedback.',
    ],
  },
  {
    years: '2024',
    title: 'Associate Data Engineer',
    org: 'Infor',
    place: 'Taguig',
    points: [
      'Investigated data incidents raised by alerts and users, and restored accurate BI reports.',
      'Traced Birst and Domo report issues to the enterprise data warehouse, and reviewed and tested the SQL changes that fixed them.',
    ],
  },
  {
    years: '2019 to 2023',
    title: 'BS Computer Engineering, cum laude',
    org: 'University of the East',
    place: 'Manila',
    points: [
      'Built the forecasting analysis for a team thesis: an XGBoost model of daily patient arrivals at a private hospital, with a 11.8% mean absolute percentage error across 8 time-series folds.',
      'Earned the Huawei HCIA-AI certification.',
    ],
  },
];

export const apps = [
  {
    name: 'Desktop automation apps',
    where: 'At Nasdaq',
    stack: ['C#', '.NET 10', 'Avalonia', 'Python', 'PySide6', 'SQLite'],
    body: 'Windows apps that analysts use to automate their work. One has a dashboard and a data import and export page, and routes disclosure files across a shared network server by their file names.',
    note: 'Employer work. Code and screens stay private.',
  },
  {
    name: 'Aegira',
    where: 'Personal Flutter app, in progress',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Drift', 'SQLite'],
    body: 'A local-first vehicle ownership companion for Filipino car owners. It keeps maintenance, fuel, running costs and renewal deadlines useful without an internet connection.',
    note: 'Unit and integration tests, and CI on Linux and macOS. Repository is private.',
  },
];

export const aiPractice = [
  { tool: 'GitHub Copilot', where: 'At Nasdaq, approved by Nasdaq', how: 'My main coding agent for the team’s automation suite.' },
  { tool: 'Claude Code and Codex', where: 'On Aegira and this site', how: 'Guided by an AGENTS.md, 12 project-specific agent skills and OpenSpec change specs, so each change starts from a written spec and ends with tests.' },
];

// year: when the repository was created. source: the tutorial credited in its README.
export const projects = [
  { name: 'Merchant Center research', year: 2026, kind: 'Data', stack: 'Python, DuckDB, Streamlit', source: 'Independent study',
    demos: [
      { label: 'Streamlit dashboard', href: 'https://jpsam07.github.io/merchant-center-research/dashboard/' },
      { label: 'marimo notebook', href: 'https://jpsam07.github.io/merchant-center-research/notebook/' },
    ],
    body: 'Among 9,100 Shopify app ratings, 13.3% gave one or two stars. Counting only written reviews raised that figure to 15.6%. A separate survey simulation shows how the mix of respondents can change a result.', href: 'https://github.com/jpsam07/merchant-center-research' },
  { name: 'SQL data warehouse', year: 2025, kind: 'Data', stack: 'SQL', source: 'Data With Baraa', body: 'A layered warehouse built from scratch, starting with the bronze layer.', href: 'https://github.com/jpsam07/sql-data-warehouse-project-from-scratch' },
  { name: 'Support Ticket Workflow', year: 2025, kind: 'Web app', stack: 'Python, Streamlit', source: 'Streamlit', body: 'A support ticket app with a form and a ticket dashboard.', href: 'https://github.com/jpsam07/support-ticket-workflow' },
  { name: 'Friends Page', year: 2025, kind: 'Web app', stack: 'Flask, JavaScript', source: 'Tech With Tim', body: 'A small full-stack app to add, edit and delete friend records.', href: 'https://github.com/jpsam07/js-and-python-simple-full-stack-web-app' },
  { name: 'Twitter-style app', year: 2024, kind: 'Web app', stack: 'MongoDB, Express, React, Node.js', source: 'MERN tutorial', body: 'A clone of X built on a posts API.', href: 'https://github.com/jpsam07/mern-twitter-clone' },
  { name: 'Chat app', year: 2025, kind: 'Web app', stack: 'PostgreSQL, Express, React, Node.js', source: 'PERN tutorial', body: 'A chat app with a message API.', href: 'https://github.com/jpsam07/pern-chat-app' },
  { name: 'CSV to Parquet converter', year: 2025, kind: 'Data', stack: 'Python', source: 'My own, written with AI assistance', body: 'Converts large CSV files to Parquet in chunks.', href: 'https://github.com/jpsam07/python-scripts-for-everything' },
  { name: 'US unemployment from FRED', year: 2023, kind: 'Data', stack: 'Python, pandas', source: 'Rob Mulla', body: 'Pulls economic data from the FRED API and compares unemployment and participation rates.', href: 'https://github.com/jpsam07/economic-data-analysis-with-fredapi' },
  { name: 'Food review sentiment', year: 2023, kind: 'Data', stack: 'NLTK, Hugging Face', source: 'Rob Mulla and DataCamp', body: 'Compares VADER and RoBERTa sentiment scores on Amazon food reviews.', href: 'https://github.com/jpsam07/sentiment-analysis-on-amazon-fine-food-reviews' },
];

export const skills = [
  { group: 'Data', items: 'SQL, data warehousing, data quality, SQLite, Birst, Domo, Excel, XGBoost forecasting' },
  { group: 'Languages', items: 'Python, C#, VBA, Dart, JavaScript, HTML, CSS' },
  { group: 'Apps', items: '.NET 10, Avalonia, PySide6, Flutter, React, Node.js' },
  { group: 'AI-assisted development', items: 'GitHub Copilot, Claude Code, Codex, agent skills, spec-driven development' },
  { group: 'Ways of working', items: 'Git, GitHub, Jupyter, Jira, Agile Scrum' },
];
