import { WindowControls, Breadcrumbs } from "#components";
import { locations } from "#constants";
import WindowWrapper from "#hoc/windowWrapper";
import useWindowStore from "#store/window";
import { Download, Bot, Code2, Sparkles } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const RESUMES = [
  {
    id: "ai",
    role: "AI Engineer Resume",
    badge: "AI & GenAI Role",
    icon: <Bot size={16} className="text-cyan-500 dark:text-cyan-400 shrink-0" />,
    file: "files/samir_singh_resume_ai.pdf",
    downloadName: "Samir_Singh_Resume_AI.pdf",
    description: "Specialized in Hybrid RAG, LangChain, Graph RAG, Gemini & Vector DBs.",
  },
  {
    id: "sde",
    role: "SDE Resume",
    badge: "Full Stack / SDE Role",
    icon: <Code2 size={16} className="text-emerald-500 dark:text-emerald-400 shrink-0" />,
    file: "files/samir_singh_resume_sde.pdf",
    downloadName: "Samir_Singh_Resume_SDE.pdf",
    description: "Specialized in React, Node.js, Express, MongoDB, Microservices & System Design.",
  },
];

const Resume = () => {
  const { windows } = useWindowStore();
  const data = windows.resume?.data;
  const [activeTab, setActiveTab] = useState("ai");

  useEffect(() => {
    if (data?.resumeRole) {
      setActiveTab(data.resumeRole);
    }
  }, [data]);

  const selectedResume = RESUMES.find((r) => r.id === activeTab) ?? RESUMES[0];

  return (
    <div className="flex flex-col w-full h-full min-w-[480px] min-h-[420px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden text-slate-800 dark:text-slate-100">
      {/* Title Header Bar */}
      <div id="window-header" className="flex items-center justify-between px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700/80 shrink-0 select-none">
        <WindowControls target="resume" />
        <div className="flex-1 px-3 overflow-hidden">
          <Breadcrumbs item={locations.resume} />
        </div>
        <a
          href={selectedResume.file}
          download={selectedResume.downloadName}
          className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
          title={`Download ${selectedResume.role}`}
        >
          <Download size={14} />
          <span>Download {selectedResume.id.toUpperCase()} Resume</span>
        </a>
      </div>

      {/* Role Switcher Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shrink-0 gap-3 overflow-x-auto">
        <div className="flex items-center gap-2">
          {RESUMES.map((r) => {
            const isActive = activeTab === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setActiveTab(r.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg ring-2 ring-blue-400/40"
                    : "bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60"
                }`}
              >
                {r.icon}
                <span>{r.role}</span>
                {isActive && <Sparkles size={12} className="text-amber-300 ml-1" />}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 truncate hidden sm:flex">
          <span className="font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-blue-600 dark:text-cyan-300 text-[11px] font-semibold">
            {selectedResume.badge}
          </span>
          <span className="truncate max-w-[280px]">{selectedResume.description}</span>
        </div>
      </div>

      {/* PDF View Container */}
      <div className="flex-1 w-full h-full overflow-y-auto p-4 flex justify-center bg-slate-100 dark:bg-slate-950">
        <Document file={selectedResume.file} key={selectedResume.file}>
          <Page pageNumber={1} renderTextLayer renderAnnotationLayer />
        </Document>
      </div>
    </div>
  );
};

const ResumeWindow = WindowWrapper(Resume, "resume");
export default ResumeWindow;
