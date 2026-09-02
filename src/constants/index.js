// =============================================================
// NAV LINKS
// =============================================================
const navLinks = [
  { id: 1, name: "Projects", type: "finder" },
  { id: 2, name: "About", type: "finder" },
  { id: 3, name: "Contact", type: "contact" },
  { id: 4, name: "Resume", type: "resume" },
];

// =============================================================
// NAV ICONS
// =============================================================
const navIcons = [
  { id: 1, img: "/icons/wifi.svg" },
  { id: 2, img: "/icons/search.svg" },
  { id: 3, img: "/icons/user.svg" },
];

// =============================================================
// DOCK APPS
// =============================================================
const dockApps = [
  { id: "finder", name: "Projects", icon: "finder.png", canOpen: true },
  { id: "safari", name: "Lab", icon: "safari.png", canOpen: true },
  { id: "photos", name: "Gallery", icon: "photos.png", canOpen: true },
  { id: "contact", name: "Contact", icon: "contact.png", canOpen: true },
  { id: "terminal", name: "Skills", icon: "terminal.png", canOpen: true },
  { id: "trash", name: "Archive", icon: "trash.png", canOpen: false },
];

// =============================================================
// TECH STACK (BASED ON YOUR SKILLS)
// =============================================================
const techStack = [
  {
    category: "Frontend",
    items: ["React.js", "Tailwind CSS", "Redux Toolkit", "Framer Motion", "HTML5", "CSS3", "JavaScript (ES6+)"],
  },
  {
    category: "Backend",
    items: ["TypeScript", "Node.js", "Express.js", "FastAPI", "WebSockets (Socket.io)", "REST APIs"],
  },
  {
    category: "Databases & Caching",
    items: ["MongoDB", "Redis", "Vector DB (Pinecone)", "Graph DB (Neo4j)", "Mongoose"],
  },
  {
    category: "AI & Machine Learning",
    items: ["RAG Systems (Vector & Graph RAG)", "LangGraph", "LangChain", "Gemini API", "OpenAI API"],
  },
  {
    category: "DevOps & Tools",
    items: ["Git", "GitHub", "Docker", "AWS (Lambda, ECS, DynamoDB, API Gateway)", "Vercel", "Render"],
  },
];

// =============================================================
// SOCIAL LINKS
// =============================================================
const socials = [
  {
    id: 1,
    text: "GitHub",
    icon: "/icons/github.svg",
    bg: "#24292e",
    link: "https://github.com/ersamirsingh",
  },
  {
    id: 2,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#0077b5",
    link: "https://linkedin.com/in/ersamirsingh",
  },
  {
    id: 3,
    text: "Codolio",
    icon: "/icons/code-xml.svg",
    bg: "#ff866b",
    link: "https://www.codolio.com/profile/ersamirsingh",
  },
];

// =============================================================
// GALLERY SECTIONS
// =============================================================
const photosLinks = [
  { id: 1, icon: "/icons/gicon1.svg", title: "Library" },
  { id: 2, icon: "/icons/gicon2.svg", title: "Memories" },
  { id: 3, icon: "/icons/file.svg", title: "Places" },
  { id: 4, icon: "/icons/gicon4.svg", title: "People" },
  { id: 5, icon: "/icons/gicon5.svg", title: "Favorites" },
];

const gallery = [
  { id: 1, img: "/my-images/ies-award.jpg" },
  { id: 2, img: "/my-images/techpreneur-hackathon.jpg" },
  { id: 3, img: "/my-images/nit-delhi-hackathon.jpg" },
  { id: 4, img: "/my-images/bootcamp-iitbhu.jpg" },
  { id: 5, img: "/my-images/brainstorming.jpg" },
];

const desktopPosition = (top, left) => ({ top, left });

export {
  navLinks,
  navIcons,
  dockApps,
  techStack,
  socials,
  photosLinks,
  gallery,
};

// =============================================================
// PROJECTS — WORK LOCATION
// =============================================================
const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // PROJECT 1 – OmniServe
    {
      id: 101,
      name: "OmniServe - Hotel Order Infrastructure",
      icon: "/images/folder.png",
      kind: "folder",
      desktopPosition: desktopPosition("5rem", "3.5rem"),
      children: [
        {
          id: 1,
          name: "About.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-8 left-10",
          image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
          subtitle: "OmniServe — Online-Offline Hotel Order Infrastructure",
          description: [
            "OmniServe — Online-Offline Hotel Order Management Infrastructure",
            "B2B omni-channel hospitality manager bridging in-restaurant table QR ordering and remote deliveries into a synchronized ticket feed for kitchen display screens (KDS), driver dispatching, and sales registers.",
            "Tech Stack: React.js, DaisyUI, Tailwind CSS, Node.js, Express.js, MongoDB, Redis, VectorDB, GraphDB, RAG",
            "Key Metrics:",
            " - 45,000+ orders synced",
            " - 240+ tables mapped",
            " - 95ms average latency",
            " - 99.9% billing accuracy",
          ],
        },
        {
          id: 2,
          name: "LiveDemo.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://omniserve.vercel.app/",
          position: "top-10 right-20",
        },
        {
          id: 3,
          name: "GitHub.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/ersamirsingh/omniserve",
          position: "top-30 right-20",
        },
        {
          id: 4,
          name: "Screenshot.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        },
      ],
    },

    // PROJECT 2 – WorkLink
    {
      id: 102,
      name: "WorkLink - AI Workforce & Dispatch Platform",
      icon: "/images/folder.png",
      kind: "folder",
      desktopPosition: desktopPosition("14rem", "3.5rem"),
      children: [
        {
          id: 1,
          name: "About.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
          subtitle: "WorkLink — AI Workforce & Dispatch Platform",
          description: [
            "WorkLink — AI-Powered Workforce & Dispatch Management Platform",
            "Dispatch management platform supporting multi-role access control (RBAC), wallet-driven lead routing, real-time alerts, and an AI recruitment matching layer to streamline candidate selection.",
            "Tech Stack: JavaScript, Node.js, Express.js, MongoDB, Redis, React.js, JWT, Vector DB (Pinecone), Graph DB (Neo4j)",
            "Key Metrics:",
            " - 94% matching accuracy",
            " - 850+ active workers",
            " - 115ms latency",
            " - 98% completion ratio",
          ],
        },
        {
          id: 2,
          name: "LiveDemo.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://worklink-frontend-2hr4.onrender.com/",
          position: "top-20 left-20",
        },
        {
          id: 3,
          name: "GitHub.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/ersamirsingh/TIT-Hackathon",
          position: "top-40 left-20",
        },
        {
          id: 4,
          name: "Screenshot.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
        },
      ],
    },

    // PROJECT 3 – CineGraph RAG
    {
      id: 103,
      name: "CineGraph RAG - Hybrid RAG Pipeline",
      icon: "/images/folder.png",
      kind: "folder",
      desktopPosition: desktopPosition("23rem", "3.5rem"),
      children: [
        {
          id: 1,
          name: "About.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
          subtitle: "CineGraph RAG — Hybrid Vector & Graph RAG Pipeline",
          description: [
            "CineGraph RAG — Hybrid RAG Pipeline with Vector & Graph Databases",
            "Movie recommendations engine combining Vector RAG (Pinecone) and Graph RAG (Neo4j) with LangGraph workflows to ground LLM contexts.",
            "Tech Stack: JavaScript, LangChain, LangGraph, Vector DB (Pinecone), Graph DB (Neo4j), Gemini API",
            "Key Metrics:",
            " - 180ms query speed",
            " - 96.5% retrieval accuracy",
            " - 0.2% hallucination rate",
          ],
        },
        {
          id: 2,
          name: "GitHub.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/ersamirsingh/GenAI/tree/main/movie-rag",
          position: "top-10 right-20",
        },
        {
          id: 3,
          name: "Screenshot.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
        },
      ],
    },

    // PROJECT 4 – CodeX DSA
    {
      id: 104,
      name: "CodeX DSA - AI Practice Platform",
      icon: "/images/folder.png",
      kind: "folder",
      desktopPosition: desktopPosition("5rem", "13rem"),
      children: [
        {
          id: 1,
          name: "About.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
          subtitle: "CodeX DSA — Full-Stack AI Practice Platform",
          description: [
            "CodeX DSA — Full-Stack AI-Powered DSA Practice Platform",
            "Coding platform helping learners practice algorithms with interactive visualizers, automated sandbox assessment, and step-by-step AI hints.",
            "Tech Stack: React.js, Node.js, Express.js, MongoDB, Socket.io, Gemini API",
            "Key Metrics:",
            " - 12,000+ AI hints generated",
            " - 85ms compiler speed",
            " - 1,200+ active users",
          ],
        },
        {
          id: 2,
          name: "LiveDemo.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://codex-fronted.onrender.com/",
          position: "top-10 right-20",
        },
        {
          id: 3,
          name: "GitHub.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/ersamirsingh/coding-platform",
          position: "top-30 right-20",
        },
        {
          id: 4,
          name: "Screenshot.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
        },
      ],
    },

    // PROJECT 5 – Quantum Cart
    {
      id: 105,
      name: "Quantum Cart - E-Commerce Microservice",
      icon: "/images/folder.png",
      kind: "folder",
      desktopPosition: desktopPosition("14rem", "13rem"),
      children: [
        {
          id: 1,
          name: "About.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-8 left-10",
          image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
          subtitle: "Quantum Cart — High-Performance Microservice",
          description: [
            "Quantum Cart — High-Performance E-Commerce Backend & Cart Microservice",
            "Scalable shopping cart and checkout pipeline resolving concurrent cart mutation race conditions with Redis distributed locks and atomic inventory checks.",
            "Tech Stack: JavaScript, Node.js, Express.js, MongoDB, Redis, Stripe API",
            "Key Metrics:",
            " - 75ms checkout latency",
            " - 100% inventory accuracy",
            " - 8,500/sec concurrent requests",
          ],
        },
        {
          id: 2,
          name: "GitHub.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/ersamirsingh/quantum-cart",
          position: "top-10 right-20",
        },
        {
          id: 3,
          name: "Screenshot.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
        },
      ],
    },

    // PROJECT 6 – judge-bias-evaluator
    {
      id: 106,
      name: "judge-bias-evaluator",
      icon: "/images/folder.png",
      kind: "folder",
      desktopPosition: desktopPosition("23rem", "13rem"),
      children: [
        {
          id: 1,
          name: "About.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-8 left-10",
          image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
          subtitle: "judge-bias-evaluator — LLM Judge & Bias Evaluation Suite",
          description: [
            "judge-bias-evaluator — Automated LLM Output Evaluation & Bias Detection Benchmark Suite",
            "Evaluation framework using LLM-as-a-Judge and pairwise scoring metrics to detect hallucination, toxicity, and systemic model bias across GenAI prompts.",
            "Tech Stack: Python, FastAPI, Gemini API, OpenAI API, LangChain, ROUGE/BLEU Metrics, PyTest",
            "Key Metrics:",
            " - 98.2% evaluation alignment with human annotators",
            " - 400+ test prompts benchmarked per second",
            " - 0.05% error margin",
          ],
        },
        {
          id: 2,
          name: "GitHub.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/ersamirsingh/judge-bias-evaluator",
          position: "top-10 right-20",
        },
        {
          id: 3,
          name: "Screenshot.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        },
      ],
    },

    // PROJECT 7 – qdrant-rag-service
    {
      id: 107,
      name: "qdrant-rag-service",
      icon: "/images/folder.png",
      kind: "folder",
      desktopPosition: desktopPosition("5rem", "22.5rem"),
      children: [
        {
          id: 1,
          name: "About.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-8 left-10",
          image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
          subtitle: "qdrant-rag-service — High-Performance Vector Retrieval Microservice",
          description: [
            "qdrant-rag-service — Distributed High-Throughput Vector Search & RAG Service",
            "Microservice leveraging Qdrant Vector DB, hybrid sparse-dense embeddings, and gRPC streaming to deliver low-latency context retrieval for enterprise LLM apps.",
            "Tech Stack: Python, Qdrant Vector DB, FastAPI, Docker, gRPC, Sentence-Transformers, Redis",
            "Key Metrics:",
            " - 18ms p99 vector retrieval latency",
            " - 1,000,000+ vector embeddings indexed",
            " - 99.95% uptime SLA",
          ],
        },
        {
          id: 2,
          name: "GitHub.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/ersamirsingh/qdrant-rag-service",
          position: "top-10 right-20",
        },
        {
          id: 3,
          name: "Screenshot.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
        },
      ],
    },
  ],
};

// =============================================================
// EXPERIMENTS / LAB SECTION (Hackathons & Competitions)
// =============================================================
const LAB_LOCATION = {
  id: 9,
  type: "lab",
  name: "Lab",
  icon: "/icons/flask-conical.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Techpreneur (IIT Jammu)",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-8",
      windowPosition: "top-[5vh] left-5",
      children: [
        {
          id: 100,
          name: "details.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-8 left-10",
          description: [
            "Status: Finalist",
            "Project: Technological architectures to resolve local resource management limitations.",
            "Role: Lead Full Stack Developer & Presenter",
          ],
        },
        {
          id: 101,
          name: "EventPhoto.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-10 right-20",
          imageUrl: "/my-images/techpreneur-hackathon.jpg",
        },
      ],
    },
    {
      id: 2,
      name: "CodeSlayer (NIT Delhi)",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-25 left-32",
      windowPosition: "top-[8vh] left-8",
      children: [
        {
          id: 200,
          name: "details.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-8 left-10",
          description: [
            "Status: Finalist",
            "Project: High-performance developer tools under strict server environments.",
            "Role: Backend Architect (TypeScript / Express)",
          ],
        },
        {
          id: 201,
          name: "EventPhoto.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-10 right-20",
          imageUrl: "/my-images/nit-delhi-hackathon.jpg",
        },
      ],
    },
    {
      id: 3,
      name: "SynergiX (VITS-Delhi)",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-40 left-8",
      windowPosition: "top-[11vh] left-10",
      children: [
        {
          id: 300,
          name: "details.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-8 left-10",
          description: [
            "Status: Finalist",
            "Project: Automated enterprise multi-channel order feeds for small businesses.",
            "Role: Lead Full Stack Engineer",
          ],
        },
        {
          id: 301,
          name: "EventPhoto.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-10 right-20",
          imageUrl: "/my-images/bootcamp-iitbhu.jpg",
        },
      ],
    },
    {
      id: 4,
      name: "Techno Innovation Challenge (TIT College)",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-55 left-32",
      windowPosition: "top-[14vh] left-12",
      children: [
        {
          id: 400,
          name: "details.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-8 left-10",
          description: [
            "Status: Finalist",
            "Project: Real-time synchronization portals for engineering teams.",
          ],
        },
        {
          id: 401,
          name: "EventPhoto.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-10 right-20",
          imageUrl: "/my-images/brainstorming.jpg",
        },
        {
          id: 402,
          name: "GitHub.link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          position: "top-30 right-20",
          href: "https://github.com/kumarnitishbxr/TIC-Invetable",
        },
      ],
    },
  ],
};

// =============================================================
// ABOUT ME
// =============================================================
const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/my-images/samir-dp.jpeg",
    },
    {
      id: 2,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-80",
      description: [
        "Samir Kumar Singh",
        "AI Engineer & Full Stack Developer based in Bhopal, India",
        "Email: samirrgpv@gmail.com",
        "Availability: Available for Full-Time Roles & Project Consultation",
        "",
        "Bio:",
        "\"I am an aspiring AI Engineer and Full Stack Developer specializing in real-time architectures, hybrid RAG pipelines, and database optimizations. I combine modern backend services and intelligent AI models with fluid, high-performance web frameworks.\"",
        "",
        "Highlights & Key Metrics:",
        " • Academic Branch Topper at IES College of Technology, Bhopal (Term 3: 8.59 GPA & Term 5: 9.29 GPA)",
        " • 5x Hackathon Finalist (IIT Jammu Techpreneur, NIT Delhi CodeSlayer, VITS-Delhi SynergiX, TIT College TIC)",
        " • 600+ Algorithmic Problems Solved (300+ LeetCode, 300+ GeeksforGeeks)",
        " • 1,200+ GitHub Commits YTD",
        "",
        "Work & Leadership Experience:",
        " 1. Virtual Full Stack Intern — eduTech (2024)",
        "    - Developed user portals and course dashboards, optimizing state management hooks and database fetch patterns.",
        "    - Tech: React, Tailwind CSS, Node.js, Express.js, MongoDB",
        " 2. Hackathon Competitor & Finalist — National & Institutional Hackathons (2024 – Present)",
        "    - Secured finalist positions in multiple national and institutional hackathons, building functional full-stack solutions under 36-hour time constraints.",
        "",
        "Education:",
        " • B.Tech in Computer Science & Engineering — IES College of Technology, Bhopal (2023 – 2027) | Grade: 8.39 CGPA",
        "   Honors: Gold Medalist / Academic Branch Topper in Term 3 (8.59 GPA) & Term 5 (9.29 GPA); Technical Lead at Coding Club.",
        " • Higher Secondary Certificate (Class XII - CBSE) — Modern Public School (2023) | Grade: 82.4% (Science Stream)",
        " • Secondary School Certificate (Class X - CBSE) — Modern Public School (2021) | Grade: 83.2%",
        "",
        "Certifications:",
        " • AWS Certified Developer – Associate (Amazon Web Services)",
        " • Meta Front-End Developer Professional Certificate (Meta / Coursera)",
        " • MongoDB Certified Developer (MongoDB University)",
      ],
    },
  ],
};

// =============================================================
// RESUME
// =============================================================
const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Samir_Singh_Resume_AI.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      resumeRole: "ai",
      href: "files/samir_singh_resume_ai.pdf",
    },
    {
      id: 2,
      name: "Samir_Singh_Resume_SDE.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      resumeRole: "sde",
      href: "files/samir_singh_resume_sde.pdf",
    },
  ],
};

// =============================================================
// TRASH
// =============================================================
const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [],
};

// =============================================================
// EXPORT LOCATIONS
// =============================================================
export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
  lab: LAB_LOCATION,
};

// =============================================================
// WINDOW CONFIG
// =============================================================
const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  about: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

const createInitialWindows = () =>
  Object.fromEntries(
    Object.entries(WINDOW_CONFIG).map(([key, window]) => [key, { ...window }])
  );

export { INITIAL_Z_INDEX, WINDOW_CONFIG, createInitialWindows };
