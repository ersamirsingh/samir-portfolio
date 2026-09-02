import { WindowControls, Breadcrumbs } from "#components";
import WindowWrapper from "#hoc/windowWrapper";
import { Sparkles, GraduationCap, Award, Trophy, Code2, Bot, CheckCircle2, ExternalLink, MapPin, Briefcase } from "lucide-react";
import React from "react";

const PROJECTS_SUMMARY = [
  {
    name: "OmniServe",
    tagline: "Online-Offline Hotel Order Infrastructure",
    role: "Lead Architect & Full Stack Developer",
    desc: "Built fault-tolerant POS ordering engine supporting zero-downtime offline syncing, real-time WebSocket ticket dispatching, and automated kitchen printing.",
    tech: ["React", "Node.js", "Express", "MongoDB", "WebSockets", "Vercel"],
    link: "https://omniserve.vercel.app/",
  },
  {
    name: "WorkLink",
    tagline: "AI Workforce & Dispatch Management Platform",
    role: "AI & Backend Systems Engineer",
    desc: "Engineered real-time workforce allocation platform utilizing Gemini API for automated skill-matching, job routing, and dynamic SMS notifications.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Socket.io"],
    link: "https://worklink-frontend-2hr4.onrender.com/",
  },
  {
    name: "CineGraph RAG",
    tagline: "Hybrid Vector & Graph RAG Engine",
    role: "AI Research Engineer",
    desc: "Pioneered hybrid movie recommendation engine combining Vector RAG (Pinecone) and Graph RAG (Neo4j) with LangGraph to reduce LLM hallucination to 0.2%.",
    tech: ["LangChain", "LangGraph", "Neo4j", "Pinecone", "Gemini API", "Python"],
    link: "https://github.com/ersamirsingh/GenAI/tree/main/movie-rag",
  },
  {
    name: "CodeX DSA",
    tagline: "Full-Stack AI-Powered DSA Practice Platform",
    role: "Full Stack Engineer",
    desc: "Created coding practice platform with interactive algorithm visualizers, isolated code execution sandboxes, and step-by-step AI hints.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Gemini API"],
    link: "https://codex-fronted.onrender.com/",
  },
  {
    name: "Quantum Cart",
    tagline: "Concurrent Cart Microservice",
    role: "Backend & Distributed Systems Engineer",
    desc: "Designed high-concurrency cart microservice resolving race conditions using Redis distributed locks, atomic MongoDB inventory updates, and Stripe checkout.",
    tech: ["Node.js", "Express", "Redis", "MongoDB", "Stripe API"],
    link: "https://github.com/ersamirsingh/quantum-cart",
  },
  {
    name: "judge-bias-evaluator",
    tagline: "Automated LLM Output & Bias Detection Suite",
    role: "AI Evaluation Engineer",
    desc: "Developed automated evaluation framework using LLM-as-a-Judge and pairwise metrics to benchmark model hallucination, toxicity, and systemic bias.",
    tech: ["Python", "FastAPI", "Gemini API", "OpenAI API", "LangChain", "PyTest"],
    link: "https://github.com/ersamirsingh/judge-bias-evaluator",
  },
  {
    name: "qdrant-rag-service",
    tagline: "High-Throughput Vector Retrieval Microservice",
    role: "Vector DB & Cloud Backend Engineer",
    desc: "Implemented ultra-low-latency (18ms p99) vector search microservice leveraging Qdrant Vector DB, hybrid sparse-dense embeddings, and gRPC streaming.",
    tech: ["Python", "Qdrant Vector DB", "FastAPI", "Docker", "gRPC", "Redis"],
    link: "https://github.com/ersamirsingh/qdrant-rag-service",
  },
];

const GALLERY_PHOTOS = [
  { img: "/my-images/ies-award.jpg", title: "IES Academic Excellence Award" },
  { img: "/my-images/nit-delhi-hackathon.jpg", title: "CodeSlayer Finalist at NIT Delhi" },
  { img: "/my-images/techpreneur-hackathon.jpg", title: "Techpreneur Finalist at IIT Jammu" },
  { img: "/my-images/bootcamp-iitbhu.jpg", title: "IIT BHU Tech Bootcamp" },
  { img: "/my-images/brainstorming.jpg", title: "System Architecture Brainstorming" },
];

const AboutMe = () => {
  return (
    <div className="flex flex-col w-full h-full min-w-[560px] min-h-[420px] bg-slate-50 dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden text-slate-800 dark:text-slate-100">
      {/* Title Header Bar */}
      <div id="window-header" className="flex items-center justify-between px-4 py-2 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700/80 shrink-0 select-none">
        <WindowControls target="about" />
        <div className="flex-1 px-3 overflow-hidden">
          <Breadcrumbs item={{ name: "Samir Kumar Singh Profile & Achievements", kind: "folder" }} />
        </div>
      </div>

      {/* Main Showcase Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white dark:bg-slate-900">
        
        {/* Profile Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10 border border-blue-500/20 shadow-sm">
          <div className="flex items-center gap-5">
            <div className="relative shrink-0">
              <img
                src="/my-images/samir-dp.jpeg"
                alt="Samir Kumar Singh"
                className="size-20 rounded-2xl object-cover ring-4 ring-blue-500/30 shadow-xl"
              />
              <span className="absolute -bottom-1 -right-1 size-5 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900" title="Active & Hiring Ready" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Samir Kumar Singh
                <Sparkles className="text-amber-500" size={20} />
              </h2>
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 mt-1">
                <MapPin size={14} /> Bhopal, MP, India • AI & Full-Stack Systems Engineer
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Specializing in Hybrid RAG, Graph RAG, Qdrant Vector DB, WebSockets & Distributed Microservices.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2 shrink-0">
            <span className="px-3 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1.5">
              <CheckCircle2 size={14} /> Available for SDE & AI Roles
            </span>
          </div>
        </div>

        {/* Academic Excellence & Honors Grid */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <GraduationCap size={16} className="text-blue-500" /> Academic Standing & Honors
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* CGPA Card */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide">College CGPA</span>
                <h4 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">8.6 <span className="text-sm font-normal text-slate-400">/ 10.0</span></h4>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Ranked in Top 3% of Computer Science Department</p>
            </div>

            {/* Academic Award */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-amber-500 uppercase tracking-wide flex items-center gap-1">
                  <Award size={13} /> Class Topper List
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">IES Academic Honor</h4>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Awarded for Outstanding Academic Performance in CS</p>
            </div>

            {/* Major Degree */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-purple-500 uppercase tracking-wide">Degree</span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">B.Tech in CS & Eng</h4>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)</p>
            </div>
          </div>
        </div>

        {/* Hackathons & Competitions */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Trophy size={16} className="text-amber-500" /> Hackathons & National Competitions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70">
              <span className="text-xs font-bold text-amber-500">🏆 Finalist</span>
              <h5 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">Techpreneur 2024</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">IIT Jammu</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70">
              <span className="text-xs font-bold text-amber-500">🏆 Finalist</span>
              <h5 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">CodeSlayer 2024</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">NIT Delhi</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70">
              <span className="text-xs font-bold text-amber-500">🏆 Finalist</span>
              <h5 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">SynergiX 2024</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">VITS Delhi</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70">
              <span className="text-xs font-bold text-emerald-500">🥇 Winner</span>
              <h5 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">TIC Hackathon</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">TIT College</p>
            </div>
          </div>
        </div>

        {/* Featured Engineering Projects & Roles */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Briefcase size={16} className="text-blue-500" /> Featured Projects & Engineering Roles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROJECTS_SUMMARY.map((p) => (
              <div
                key={p.name}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 hover:border-blue-500/50 transition-all space-y-2 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Code2 size={15} className="text-blue-500 shrink-0" />
                      {p.name}
                    </h4>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-500">
                      <ExternalLink size={14} />
                    </a>
                  </div>
                  <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 mt-0.5">{p.role}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">{p.desc}</p>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-200/60 dark:border-slate-700/50">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo Gallery Highlights */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Moments & Highlights</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {GALLERY_PHOTOS.map((item, idx) => (
              <div key={idx} className="group relative rounded-xl overflow-hidden aspect-video border border-slate-200 dark:border-slate-800 bg-slate-900 shadow-sm">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2 flex items-end">
                  <span className="text-[10px] font-semibold text-white truncate">{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

const AboutMeWindow = WindowWrapper(AboutMe, "about");
export default AboutMeWindow;
