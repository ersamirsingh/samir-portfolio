import WindowControls from "#components/WindowControls";
import Breadcrumbs from "#components/Breadcrumbs";
import { techStack, locations, socials } from "#constants";
import windowWrapper from "#hoc/windowWrapper";
import useWindowStore from "#store/window";
import useLocationStore from "#store/location";
import { Check, HelpCircle, Terminal as TerminalIcon, Sparkles, Folder, FileText, Image as ImageIcon, Globe, FileCode, Play } from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import SnakeGame from "./components/SnakeGame";

const ROW_DELAY = 200;

const TechRow = ({ category, items, delay }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  if (!visible) return null;

  return (
    <li className="flex items-start gap-3 py-1.5 border-b border-emerald-500/20">
      <Check className="text-emerald-400 mt-0.5 shrink-0" size={15} />
      <span className="font-bold text-emerald-400 w-44 shrink-0">{category}:</span>
      <span className="text-slate-200">{items.join(", ")}</span>
    </li>
  );
};

const COMMAND_HINTS = [
  { cmd: "projects", label: "📁 projects", desc: "Open Projects Directory" },
  { cmd: "contact", label: "✉️ contact", desc: "Open Contact & Socials" },
  { cmd: "skills", label: "💻 skills", desc: "List Tech Stack Matrix" },
  { cmd: "photos", label: "🖼️ photos", desc: "Open Photo Gallery" },
  { cmd: "about", label: "👤 about", desc: "Open About Samir Profile" },
  { cmd: "resume", label: "📄 resume", desc: "Open PDF Resume Window" },
  { cmd: "lab", label: "🧪 lab", desc: "Open Hackathons Lab" },
  { cmd: "ls", label: "📂 ls", desc: "List System Directories & Files" },
  { cmd: "tree", label: "🌲 tree", desc: "Display Full System Directory Tree" },
  { cmd: "home", label: "🏠 home", desc: "Reset to Home Root /" },
  { cmd: "clear", label: "🧹 clear", desc: "Clear Terminal History" },
  { cmd: "play snake", label: "🐍 snake", desc: "Play Retro Snake Game" },
];

const Terminal = () => {
  const { openWindow } = useWindowStore();
  const { setActiveLocation } = useLocationStore();
  const [showHints, setShowHints] = useState(false);

  const [history, setHistory] = useState([
    { type: 'output', content: 'Welcome to SamirOS Terminal v2.0.0 (Interactive Developer Shell)' },
    { type: 'output', content: 'Click "💡 Commands" above or type "help" to see available navigation & directory commands.' },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim();
    if (!trimmed) {
      setHistory(prev => [...prev, { type: 'command', content: '' }]);
      return;
    }

    const newHistory = [...history, { type: 'command', content: trimmed }];
    const lower = trimmed.toLowerCase();

    // Navigation & Quick App Commands
    if (["projects", "cd projects", "work"].includes(lower)) {
      setActiveLocation(locations.work);
      openWindow("finder");
      newHistory.push({ type: 'output', content: '🚀 Opened Projects Finder Window!' });
    } else if (["contact", "cd contact", "mail"].includes(lower)) {
      openWindow("contact");
      newHistory.push({ type: 'output', content: '✉️ Opened Contact Window!' });
    } else if (["photos", "gallery", "cd photos"].includes(lower)) {
      openWindow("photos");
      newHistory.push({ type: 'output', content: '🖼️ Opened Photo Gallery Window!' });
    } else if (["about", "cd about", "me"].includes(lower)) {
      setActiveLocation(locations.about);
      openWindow("finder");
      newHistory.push({ type: 'output', content: '👤 Opened About Profile Window!' });
    } else if (["resume", "cv", "pdf"].includes(lower)) {
      openWindow("resume");
      newHistory.push({ type: 'output', content: '📄 Opened Samir Resume PDF!' });
    } else if (["lab", "hackathons", "cd lab"].includes(lower)) {
      setActiveLocation(locations.lab);
      openWindow("safari");
      newHistory.push({ type: 'output', content: '🧪 Opened Experiment Lab Window!' });
    } else if (["home", "cd ~", "cd /"].includes(lower)) {
      newHistory.push({ type: 'output', content: '🏠 Reset to Root Directory [/]. All system modules ready.' });
    } else if (["skills", "show tech stack", "techstack"].includes(lower)) {
      newHistory.push({ type: 'techstack' });
    } else if (["ls", "dir", "list"].includes(lower)) {
      newHistory.push({ type: 'ls' });
    } else if (["tree", "system tree"].includes(lower)) {
      newHistory.push({ type: 'tree' });
    } else if (["play snake", "snake", "game"].includes(lower)) {
      newHistory.push({ type: 'game' });
    } else if (["help", "hints", "hint"].includes(lower)) {
      newHistory.push({ type: 'help' });
    } else if (lower === "clear") {
      setHistory([]);
      setInput('');
      return;
    } else if (lower === "whoami") {
      newHistory.push({ type: 'output', content: 'Samir Kumar Singh — AI Engineer & Full Stack Developer based in Bhopal, India.\nSpecializing in Hybrid RAG, WebSockets, Redis Caching, and React/Node.' });
    } else {
      newHistory.push({ type: 'output', content: `command not found: ${trimmed}. Type "help" or click "💡 Commands" for list of commands.` });
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    }
  };

  return (
    <div className="h-full w-full flex flex-col bg-[#16171d] overflow-hidden rounded-xl min-w-[480px] min-h-[360px] text-slate-200">
      {/* Title Header Bar */}
      <div id="window-header" className="flex items-center justify-between px-4 py-2 bg-[#21232d] border-b border-slate-700/80 shrink-0 select-none text-slate-300">
        <WindowControls target="terminal" />
        <div className="flex-1 px-3 overflow-hidden">
          <Breadcrumbs item={{ name: "Skills Terminal", kind: "folder" }} className="!text-slate-300" />
        </div>

        {/* Hint / Commands Toggle Button */}
        <button
          onClick={() => setShowHints(!showHints)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-xs font-semibold border border-emerald-500/40 transition-colors cursor-pointer"
          title="Toggle Command Hints Bar"
        >
          <HelpCircle size={14} />
          <span>💡 Commands</span>
        </button>
      </div>

      {/* Quick Command Hint Drawer */}
      {showHints && (
        <div className="p-3 bg-[#1e202a] border-b border-slate-700/70 shrink-0 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles size={14} /> Click any command below to execute:
            </span>
            <button
              onClick={() => setShowHints(false)}
              className="text-[11px] text-slate-400 hover:text-slate-200 underline"
            >
              Hide
            </button>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap max-h-28 overflow-y-auto hide-scrollbar">
            {COMMAND_HINTS.map((h) => (
              <button
                key={h.cmd}
                onClick={() => {
                  handleCommand(h.cmd);
                  setShowHints(false);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-emerald-600/30 border border-slate-700 hover:border-emerald-500/50 text-xs text-slate-200 font-mono transition-all cursor-pointer"
                title={h.desc}
              >
                <span>{h.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Terminal Console Output */}
      <div 
        className="flex-1 overflow-y-auto p-5 font-mono text-xs sm:text-sm leading-relaxed hide-scrollbar text-emerald-400 bg-[#121318]"
        onClick={() => document.getElementById("terminal-input")?.focus()}
      >
        {history.map((entry, i) => {
          if (entry.type === 'command') {
            return (
              <div key={i} className="mb-2 flex items-center gap-2">
                <span className="font-bold text-emerald-400">samir@portfolio:~$</span>
                <span className="text-white">{entry.content}</span>
              </div>
            );
          }
          if (entry.type === 'output') {
            return <div key={i} className="mb-3 whitespace-pre-wrap text-slate-300">{entry.content}</div>;
          }
          if (entry.type === 'help') {
            return (
              <div key={i} className="mb-4 p-3 rounded-lg bg-slate-800/60 border border-slate-700/60 text-slate-200 space-y-2">
                <p className="font-bold text-emerald-400">AVAILABLE TERMINAL COMMANDS:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs">
                  {COMMAND_HINTS.map((h) => (
                    <div key={h.cmd} className="flex items-center gap-2">
                      <span className="text-emerald-300 font-bold w-24">{h.cmd}</span>
                      <span className="text-slate-400">{h.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          }
          if (entry.type === 'ls') {
            return (
              <div key={i} className="mb-4 p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="text-xs font-bold text-amber-400 border-b border-slate-800 pb-1">
                  📁 DIRECTORY FOLDERS:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-medium text-slate-200">
                  <div className="flex items-center gap-1.5 cursor-pointer hover:text-blue-400" onClick={() => handleCommand('projects')}>
                    <Folder size={14} className="text-amber-500" /> Projects/ (Work)
                  </div>
                  <div className="flex items-center gap-1.5 cursor-pointer hover:text-blue-400" onClick={() => handleCommand('lab')}>
                    <Folder size={14} className="text-amber-500" /> Experiments_Lab/
                  </div>
                  <div className="flex items-center gap-1.5 cursor-pointer hover:text-blue-400" onClick={() => handleCommand('about')}>
                    <Folder size={14} className="text-amber-500" /> About_Me/
                  </div>
                  <div className="flex items-center gap-1.5 cursor-pointer hover:text-blue-400" onClick={() => handleCommand('resume')}>
                    <Folder size={14} className="text-amber-500" /> Resume/
                  </div>
                  <div className="flex items-center gap-1.5 cursor-pointer hover:text-blue-400" onClick={() => handleCommand('photos')}>
                    <Folder size={14} className="text-amber-500" /> Photo_Gallery/
                  </div>
                  <div className="flex items-center gap-1.5 cursor-pointer hover:text-blue-400" onClick={() => handleCommand('contact')}>
                    <Folder size={14} className="text-amber-500" /> Contact_Links/
                  </div>
                </div>

                <div className="text-xs font-bold text-cyan-400 border-b border-slate-800 pb-1 pt-2">
                  📄 DIRECTORY FILES:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-300">
                  <div className="flex items-center gap-1.5"><FileText size={13} className="text-cyan-400" /> About.txt (inside Projects)</div>
                  <div className="flex items-center gap-1.5"><ImageIcon size={13} className="text-purple-400" /> Screenshot.png (inside Projects)</div>
                  <div className="flex items-center gap-1.5"><Globe size={13} className="text-blue-400" /> LiveDemo.link (inside Projects)</div>
                  <div className="flex items-center gap-1.5"><FileCode size={13} className="text-red-400" /> Samir_Singh_Resume.pdf</div>
                </div>
              </div>
            );
          }
          if (entry.type === 'tree') {
            return (
              <div key={i} className="mb-4 p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-300 leading-relaxed whitespace-pre">
{`ROOT [/]
├── 📁 Projects (Work)
│   ├── 📁 OmniServe/ [About.txt, LiveDemo.link, GitHub.link, Screenshot.png]
│   ├── 📁 WorkLink/ [About.txt, LiveDemo.link, GitHub.link, Screenshot.png]
│   ├── 📁 CineGraph RAG/ [About.txt, GitHub.link, Screenshot.png]
│   ├── 📁 CodeX DSA/ [About.txt, LiveDemo.link, GitHub.link, Screenshot.png]
│   └── 📁 Quantum Cart/ [About.txt, GitHub.link, Screenshot.png]
├── 📁 Lab (Hackathons)
│   ├── 📁 Techpreneur (IIT Jammu)/ [details.txt, EventPhoto.png]
│   ├── 📁 CodeSlayer (NIT Delhi)/ [details.txt, EventPhoto.png]
│   ├── 📁 SynergiX (VITS-Delhi)/ [details.txt, EventPhoto.png]
│   └── 📁 TIC (TIT College)/ [details.txt, EventPhoto.png]
├── 📁 About [me.png, about-me.txt]
├── 📁 Resume [Samir_Singh_Resume.pdf]
├── 📁 Gallery [Library, Memories, Places, Favorites]
└── 📁 Contact [GitHub, LinkedIn, Codolio, Email Form]`}
              </div>
            );
          }
          if (entry.type === 'techstack') {
            return (
              <div key={i} className="mb-5 mt-2">
                <p className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Core Engineering Skills & Technology Matrix:</p>
                <ul className="space-y-1">
                  {techStack.map(({ category, items }, j) => (
                    <TechRow
                      key={category}
                      category={category}
                      items={items}
                      delay={j * ROW_DELAY}
                    />
                  ))}
                </ul>
                <div className="flex items-center gap-2 mt-4 text-emerald-400 font-semibold text-xs">
                  <Check size={15} /> All 5 engineering stacks loaded (100%)
                </div>
              </div>
            );
          }
          if (entry.type === 'game') {
            return (
              <div key={i} className="mb-6">
                <SnakeGame onExit={() => handleCommand('clear')} />
              </div>
            );
          }
          return null;
        })}
        
        <div className="flex items-center flex-wrap pt-2">
          <span className="font-bold text-emerald-400">samir@portfolio:~$</span>
          <input
            id="terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none border-none text-white font-mono ml-2 min-w-[200px]"
            autoFocus
            spellCheck="false"
            autoComplete="off"
          />
        </div>
        <div ref={bottomRef} className="h-4" />
      </div>
    </div>
  );
};

const TerminalWindow = windowWrapper(Terminal, "terminal");

export default TerminalWindow;
