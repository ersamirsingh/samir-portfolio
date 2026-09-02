import React, { useState, useEffect, useRef } from "react";
import useSpotlightStore from "#store/spotlight";
import useWindowStore from "#store/window";
import useLocationStore from "#store/location";
import { locations, socials, techStack } from "#constants";
import { Search, Folder, Terminal, FileText, Mail, ExternalLink, Sparkles, X, Code, Trophy } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const SpotlightSearch = () => {
  const { isOpen, closeSpotlight } = useSpotlightStore();
  const { openWindow } = useWindowStore();
  const { setActiveLocation } = useLocationStore();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const modalRef = useRef(null);
  const inputRef = useRef(null);

  // Global keydown handler for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        useSpotlightStore.getState().toggleSpotlight();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Animation on open
  useGSAP(() => {
    if (isOpen) {
      gsap.fromTo(
        modalRef.current,
        { scale: 0.95, opacity: 0, y: -20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }
      );
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Search items database
  const searchItems = [
    {
      id: "win-projects",
      title: "Projects / Work Directory",
      category: "Applications",
      icon: <Folder className="text-amber-500" size={18} />,
      action: () => {
        setActiveLocation(locations.work);
        openWindow("finder");
        closeSpotlight();
      },
    },
    {
      id: "win-about",
      title: "About Samir Kumar Singh",
      category: "Applications",
      icon: <Sparkles className="text-blue-500" size={18} />,
      action: () => {
        setActiveLocation(locations.about);
        openWindow("finder");
        closeSpotlight();
      },
    },
    {
      id: "win-terminal",
      title: "Terminal & Core Skills Matrix",
      category: "Applications",
      icon: <Terminal className="text-emerald-500" size={18} />,
      action: () => {
        openWindow("terminal");
        closeSpotlight();
      },
    },
    {
      id: "win-contact",
      title: "Contact & Social Links",
      category: "Applications",
      icon: <Mail className="text-purple-500" size={18} />,
      action: () => {
        openWindow("contact");
        closeSpotlight();
      },
    },
    {
      id: "win-resume",
      title: "Samir's Resume (PDF)",
      category: "Applications",
      icon: <FileText className="text-rose-500" size={18} />,
      action: () => {
        openWindow("resume");
        closeSpotlight();
      },
    },
    // Featured Projects
    {
      id: "proj-omniserve",
      title: "OmniServe — Online-Offline Hotel Order Infrastructure",
      category: "Projects",
      icon: <Code className="text-cyan-500" size={18} />,
      action: () => {
        window.open("https://omniserve.vercel.app/", "_blank");
        closeSpotlight();
      },
    },
    {
      id: "proj-worklink",
      title: "WorkLink — AI Workforce & Dispatch Management Platform",
      category: "Projects",
      icon: <Code className="text-cyan-500" size={18} />,
      action: () => {
        window.open("https://worklink-frontend-2hr4.onrender.com/", "_blank");
        closeSpotlight();
      },
    },
    {
      id: "proj-cinegraph",
      title: "CineGraph RAG — Hybrid Vector & Graph RAG Movie Recommendations Engine",
      category: "Projects",
      icon: <Code className="text-cyan-500" size={18} />,
      action: () => {
        window.open("https://github.com/ersamirsingh/GenAI/tree/main/movie-rag", "_blank");
        closeSpotlight();
      },
    },
    {
      id: "proj-codex",
      title: "CodeX DSA — Full-Stack AI-Powered DSA Practice Platform",
      category: "Projects",
      icon: <Code className="text-cyan-500" size={18} />,
      action: () => {
        window.open("https://codex-fronted.onrender.com/", "_blank");
        closeSpotlight();
      },
    },
    {
      id: "proj-quantum",
      title: "Quantum Cart — High-Performance E-Commerce Backend & Cart Microservice",
      category: "Projects",
      icon: <Code className="text-cyan-500" size={18} />,
      action: () => {
        window.open("https://github.com/ersamirsingh/quantum-cart", "_blank");
        closeSpotlight();
      },
    },
    {
      id: "proj-judge-bias",
      title: "judge-bias-evaluator — Automated LLM Output & Bias Detection Benchmark Suite",
      category: "Projects",
      icon: <Code className="text-cyan-500" size={18} />,
      action: () => {
        window.open("https://github.com/ersamirsingh/judge-bias-evaluator", "_blank");
        closeSpotlight();
      },
    },
    {
      id: "proj-qdrant-rag",
      title: "qdrant-rag-service — Distributed High-Throughput Vector Search & RAG Service",
      category: "Projects",
      icon: <Code className="text-cyan-500" size={18} />,
      action: () => {
        window.open("https://github.com/ersamirsingh/qdrant-rag-service", "_blank");
        closeSpotlight();
      },
    },
    // Hackathons
    {
      id: "hack-techpreneur",
      title: "Techpreneur (IIT Jammu) — Finalist",
      category: "Hackathons",
      icon: <Trophy className="text-amber-400" size={18} />,
      action: () => {
        setActiveLocation(locations.lab);
        openWindow("finder");
        closeSpotlight();
      },
    },
    {
      id: "hack-codeslayer",
      title: "CodeSlayer (NIT Delhi) — Finalist",
      category: "Hackathons",
      icon: <Trophy className="text-amber-400" size={18} />,
      action: () => {
        setActiveLocation(locations.lab);
        openWindow("finder");
        closeSpotlight();
      },
    },
    {
      id: "hack-synergix",
      title: "SynergiX (VITS-Delhi) — Finalist",
      category: "Hackathons",
      icon: <Trophy className="text-amber-400" size={18} />,
      action: () => {
        setActiveLocation(locations.lab);
        openWindow("finder");
        closeSpotlight();
      },
    },
    // Social Links
    ...socials.map((s) => ({
      id: `social-${s.id}`,
      title: `${s.text} Profile (${s.link})`,
      category: "Social Links",
      icon: <ExternalLink className="text-blue-400" size={18} />,
      action: () => {
        window.open(s.link, "_blank");
        closeSpotlight();
      },
    })),
  ];

  // Filtering
  const filtered = query.trim()
    ? searchItems.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      )
    : searchItems;

  const handleInputKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
    } else if (e.key === "Escape") {
      closeSpotlight();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[20000] flex items-start justify-center pt-24 bg-black/40 backdrop-blur-md"
      onClick={closeSpotlight}
    >
      <div
        ref={modalRef}
        className="w-full max-w-2xl bg-white/80 dark:bg-slate-900/90 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/20 dark:border-slate-800 overflow-hidden text-slate-800 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200/60 dark:border-slate-800">
          <Search size={22} className="text-slate-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Spotlight Search (Projects, Skills, Hackathons, Contact)..."
            className="w-full bg-transparent outline-none text-lg placeholder-slate-400 font-medium"
          />
          <button
            onClick={closeSpotlight}
            className="p-1 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800 text-slate-400"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto p-2 hide-scrollbar">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-400 font-medium">
              No results found for "{query}"
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-blue-600 text-white"
                      : "hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isSelected ? "text-white" : ""}>{item.icon}</span>
                    <span className="font-medium text-[15px] truncate max-w-[480px]">
                      {item.title}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                      isSelected
                        ? "bg-blue-500 text-white"
                        : "bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {item.category}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 bg-slate-100/70 dark:bg-slate-950/60 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded font-mono">↑↓</kbd> Navigate</span>
            <span><kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded font-mono">↵</kbd> Open</span>
            <span><kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded font-mono">ESC</kbd> Close</span>
          </div>
          <span className="font-mono text-[11px] text-blue-500">Cmd+K Launcher</span>
        </div>
      </div>
    </div>
  );
};

export default SpotlightSearch;
