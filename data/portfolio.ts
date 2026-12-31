import type { Project, Article } from "@/types";
export const profile = {
  name: "Praveen Kumar",
  roles: ["AI Developer", "Data Analyst", "Full-Stack Developer"],
  description:
    "I build intelligent applications, AI-powered automation, data-driven solutions, and modern digital experiences that solve real-world problems.",
  education:
    "B.Tech Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
  github: "https://github.com/praveenkumar8934",
  linkedin: "https://www.linkedin.com/in/praveen-kumar-data",
  email: process.env.NEXT_PUBLIC_EMAIL || "pk5952424@gmail.com",
  phone: "8934039262",
  portrait: "/praveen.png",
  resume: "/resume",
  available: true,
  certifications: [] as string[],
  achievements: [] as string[],
  intro:
    "I’m interested in the space between a messy dataset and a decision. I start with the question someone needs to answer, then work back to the data, model and interface.",
  goal: "I want to build useful AI products with teams that care about reliability and clear user experiences.",
};
export const navigation = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Journey",
  "Blog",
  "Contact",
];
export const skills = {
  "AI & Machine Learning": [
    "Python",
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "LLMs",
    "RAG",
    "LangChain",
    "AI Agents",
    "Prompt Engineering",
  ],
  "Data Analytics": [
    "SQL",
    "Microsoft Excel",
    "Power BI",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Exploratory Data Analysis",
    "Data Visualization",
  ],
  "Full-Stack": [
    "React",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "Django",
    "REST APIs",
    "PostgreSQL",
    "Redis",
  ],
  "Automation & Tools": [
    "n8n",
    "Docker",
    "Git",
    "GitHub",
    "Vercel",
    "Render",
    "OpenRouter",
    "Model Context Protocol (MCP)",
  ],
};
export const projects: Project[] = [
  {
    slug: "perfume",
    title: "AURA Paris Perfume Store",
    description:
      "Compare fragrance notes, choose a bottle size and order perfume with cash on delivery.",
    categories: ["Full-Stack"],
    stack: ["Next.js", "JavaScript", "SQLite"],
    flow: [
      "Scent finder",
      "Bottle size",
      "Shopping bag",
      "Guest checkout",
      "Inventory",
    ],
    status: "Deployed",
    repo: "perfume-website",
    demo: "https://perfume-website-opal-eta.vercel.app",
    screenshot: "/perfume.jpg",
  },
  {
    slug: "datapilot-ai",
    title: "DataPilot AI",
    description:
      "Preview the dashboard for data cleaning, SQL queries and visualization. The live demo shows the interface only.",
    categories: ["AI", "Data Analytics", "Full-Stack"],
    stack: ["Next.js", "FastAPI", "Pandas", "SQL"],
    flow: ["Dataset", "FastAPI", "Pandas", "Visual report"],
    status: "Deployed",
    repo: "DataPilot-AI",
    demo: "https://data-pilot-ai-red.vercel.app",
    screenshot: "/datapilot.jpg",
  },
  {
    slug: "duochat",
    title: "DuoChat",
    description:
      "Invite someone to a private conversation and exchange messages, photos and voice notes in real time.",
    categories: ["Full-Stack"],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    flow: ["Sign in", "Invitation", "Direct conversation", "Real-time updates"],
    status: "Deployed",
    repo: "DuoChat",
    demo: "https://duo-chat-snowy.vercel.app",
    screenshot: "/duochat.jpg",
  },
  {
    slug: "ashwin",
    title: "Ashwin Coaching Center",
    description:
      "Connect students, parents, teachers and administrators across a coaching institute.",
    categories: ["Full-Stack"],
    stack: ["React Native", "FastAPI", "PostgreSQL"],
    flow: ["Role-based apps", "FastAPI", "PostgreSQL"],
    status: "Deployed",
    repo: "Ashwin-coaching-center-android-app",
    demo: "https://ashwin-coaching-center.vercel.app",
    screenshot: "/ashwin.jpg",
  },
  {
    slug: "smartdine",
    title: "SmartDine QR",
    description:
      "Scan a table code, browse the menu and track an order from the same phone.",
    categories: ["Full-Stack"],
    stack: ["TypeScript", "QR", "Cashfree"],
    flow: ["Table QR", "Shared session", "Kitchen", "Order status"],
    status: "Deployed",
    repo: "Restaurant-Management-system",
    demo: "https://frontend-bay-seven-56.vercel.app",
    screenshot: "/smartdine.jpg",
  },
  {
    slug: "interview",
    title: "Data Analyst Interview Playbook",
    description:
      "Practice 118 interview questions across nine chapters and reveal model answers as you study.",
    categories: ["Data Analytics"],
    stack: ["HTML", "CSS", "JavaScript"],
    flow: [
      "Choose a chapter",
      "Practice question",
      "Reveal answer",
      "Resume reading",
    ],
    status: "Deployed",
    repo: "Data-Analyst-Interview-Questions",
    demo: "https://dataanalystinterview.vercel.app",
    screenshot: "/interview.jpg",
  },
  {
    slug: "portfolio",
    title: "Praveen Kumar Portfolio",
    description:
      "Search projects by technology, compare two builds side by side and share a filtered view.",
    categories: ["Full-Stack"],
    stack: ["Next.js", "TypeScript", "Three.js", "MDX"],
    flow: ["Project catalog", "Filters", "Comparison", "Case study"],
    status: "Deployed",
    repo: "praveen-portfolio",
    demo: "https://praveen-portfolio-brown.vercel.app",
    screenshot: "/portfolio.jpg",
  },
  {
    slug: "school",
    title: "Nova Academy School Website",
    description:
      "Explore courses, meet the faculty and browse campus photos before contacting the school.",
    categories: ["Full-Stack"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    flow: ["School overview", "Courses", "Faculty", "Contact"],
    status: "Status unconfirmed",
    repo: "School-Website-",
  },
  {
    slug: "tejas",
    title: "Tejas Computer Institute",
    description:
      "Explore computer courses, plan a learning path and practice coding in a browser-based lab.",
    categories: ["Full-Stack"],
    stack: ["Node.js", "Express", "HTML", "JavaScript"],
    flow: ["Course catalog", "Learning roadmap", "Practice arena", "Code lab"],
    status: "Deployed",
    repo: "Tejas-Computer-Institute",
    demo: "https://tejas-computer-institute.onrender.com",
    screenshot: "/tejas.jpg",
  },
  {
    slug: "ai-job-matcher",
    title: "AI Job Matcher",
    description:
      "Compare résumés with job requirements using language models and hybrid scoring.",
    categories: ["AI", "Data Analytics"],
    stack: ["LLMs", "PostgreSQL", "Redis"],
    flow: ["Résumé + job", "LLM analysis", "Hybrid scoring", "Match report"],
    status: "Status unconfirmed",
  },
  {
    slug: "lead-generation",
    title: "AI Lead Generation System",
    description:
      "Automate business discovery, website verification and lead tracking.",
    categories: ["Automation", "AI"],
    stack: ["n8n", "Google Sheets"],
    flow: ["Business search", "Website check", "n8n", "Google Sheets"],
    status: "Status unconfirmed",
  },
  {
    slug: "file2qr",
    title: "File2QR",
    description: "Turn an uploaded file into a shareable QR code.",
    categories: ["SaaS", "Full-Stack"],
    stack: ["Next.js", "Django", "PostgreSQL", "Redis"],
    flow: ["Upload", "Django API", "Share URL", "QR code"],
    repo: "File2QR",
    status: "Status unconfirmed",
  },
  {
    slug: "rag-assistant",
    title: "RAG Document Assistant",
    description:
      "Ask questions across documents and websites with retrieval-augmented generation.",
    categories: ["AI"],
    stack: ["RAG", "LLMs"],
    flow: ["Sources", "Retrieval", "LLM", "Answer"],
    status: "Status unconfirmed",
  },
  {
    slug: "voice-assistant",
    title: "AI Voice Assistant",
    description:
      "A conversational voice interface for Hindi, English and Hinglish.",
    categories: ["AI"],
    stack: ["Speech recognition", "NLP"],
    flow: ["Speech", "Transcription", "Language processing", "Voice response"],
    status: "Status unconfirmed",
  },
];
export const journey = [
  ["Education", profile.education],
  [
    "Technical foundations",
    "Python, SQL and machine learning form the foundation of my work.",
  ],
  [
    "Data analytics",
    "DataPilot AI brings exploratory analysis and visualization together.",
  ],
  [
    "Full-stack development",
    "File2QR and SmartDine QR connect web applications to everyday tasks.",
  ],
  [
    "AI & automation",
    "My focus extends to retrieval, multilingual assistants and automated business workflows.",
  ],
  ["Current goals", profile.goal],
];
export const services = [
  [
    "AI Application Development",
    "Add model-powered features to a product.",
    "Python · FastAPI",
  ],
  [
    "AI Agent Development",
    "Design agents that use tools to complete tasks.",
    "LangChain · MCP",
  ],
  [
    "Business Process Automation",
    "Connect business apps and automate recurring work.",
    "n8n · Google Sheets",
  ],
  [
    "Data Analytics and BI Dashboards",
    "Turn operational data into reports your team can explore.",
    "SQL · Power BI",
  ],
  [
    "Full-Stack Website Development",
    "Build responsive websites backed by persistent data.",
    "Next.js · PostgreSQL",
  ],
  [
    "API Development and Integration",
    "Connect services using documented interfaces.",
    "FastAPI · Django",
  ],
  [
    "RAG and LLM Applications",
    "Build search and question answering over your documents.",
    "RAG · OpenRouter",
  ],
];
export const articles: Article[] = [
  {
    slug: "missing-data",
    title: "Count missing values before cleaning data",
    category: "Data Analytics",
    sample: true,
    summary:
      "A small Pandas check that makes the cost of dropping rows visible.",
  },
  {
    slug: "retrieval",
    title: "Test retrieval before tuning a prompt",
    category: "Artificial Intelligence",
    sample: true,
    summary: "Separate missing evidence from errors in generation.",
  },
  {
    slug: "retries",
    title: "Make a workflow safe to retry",
    category: "Automation",
    sample: true,
    summary:
      "Use a stable event ID to keep duplicate requests out of a workflow.",
  },
];
