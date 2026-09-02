import { WindowControls, Breadcrumbs } from "#components";
import { locations } from "#constants";
import WindowWrapper from "#hoc/windowWrapper";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window.js";
import React, { useRef } from "react";
import clsx from "clsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const STRICT_FAVORITES = [
  { id: "about", name: "About Samir", actionKey: "about", icon: "/icons/info.svg" },
  { id: "work", name: "Featured Projects", locationKey: "work", icon: "/images/folder.png" },
  { id: "resume", name: "Resumes & Roles", locationKey: "resume", icon: "/images/pdf.png" },
  { id: "terminal", name: "Skills & Matrix", actionKey: "terminal", icon: "/images/terminal.png" },
  { id: "lab", name: "Experiment Lab", locationKey: "lab", icon: "/images/safari.png" },
  { id: "contact", name: "Contact & Reach Out", actionKey: "contact", icon: "/images/contact.png" },
];

const getItemKey = (item) => item.type ?? `${item.kind}-${item.fileType ?? "folder"}-${item.name}`;

const Finder = () => {
  const { openWindow } = useWindowStore();
  const { activeLocation, setActiveLocation } = useLocationStore();
  const contentRef = useRef(null);

  // Staggered reveal animation
  useGSAP(() => {
    const items = contentRef.current?.querySelectorAll("li");
    if (!items?.length) return;
    gsap.fromTo(
      items,
      { opacity: 0, y: 16, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.35,
        stagger: 0.05,
        ease: "back.out(1.4)",
      }
    );
  }, [activeLocation]);

  const openItem = (item) => {
    if (item.fileType === "pdf") {
      return openWindow("resume", item, { parentWindowKey: "finder" });
    }
    if (item.kind === "folder") return setActiveLocation(item);
    if (["fig", "url"].includes(item.fileType) && item.href)
      return window.open(item.href, "_blank");

    openWindow(`${item.fileType}${item.kind}`, item, {
      parentWindowKey: "finder",
    });
  };

  const handleFavoriteClick = (fav) => {
    if (fav.actionKey) {
      openWindow(fav.actionKey);
    } else if (fav.locationKey && locations[fav.locationKey]) {
      setActiveLocation(locations[fav.locationKey]);
    }
  };

  return (
    <div className="flex flex-col w-full h-full min-w-[520px] min-h-[360px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden">
      {/* Title Header Bar */}
      <div id="window-header" className="flex items-center justify-between px-4 py-2.5 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-800 shrink-0 select-none">
        <WindowControls target="finder" />
        <div className="flex-1 px-3 overflow-hidden">
          <Breadcrumbs item={activeLocation} />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 flex flex-1 overflow-hidden">
        {/* Sidebar with Strict Favorites Order */}
        <div className="w-52 bg-slate-50 dark:bg-slate-950/60 border-r border-slate-200 dark:border-slate-800 flex flex-col p-3 space-y-4 shrink-0 overflow-y-auto">
          <div className="space-y-1">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-1">Quick Navigation</h3>
            <ul className="space-y-0.5">
              {STRICT_FAVORITES.map((fav) => {
                const isSelected = fav.locationKey && locations[fav.locationKey] === activeLocation;
                return (
                  <li
                    key={fav.id}
                    onClick={() => handleFavoriteClick(fav)}
                    className={clsx(
                      "flex items-center gap-2 px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors text-xs font-medium",
                      isSelected
                        ? "bg-blue-600 text-white shadow-sm font-semibold"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                    )}
                  >
                    <img src={fav.icon} className="w-4 h-4 object-contain" alt={fav.name} />
                    <p className="truncate">{fav.name}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Content Area - Displays normal files or subfolders */}
        <ul ref={contentRef} className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 content-start gap-5 p-6 bg-white dark:bg-slate-900 overflow-y-auto">
          {activeLocation?.children?.map((item) => (
            <li
              key={`${activeLocation.name}-${getItemKey(item)}`}
              onClick={() => openItem(item)}
              style={{ opacity: 0 }}
              className="flex flex-col items-center justify-center p-3.5 rounded-xl hover:bg-slate-100/90 dark:hover:bg-slate-800/80 cursor-pointer transition-all border border-transparent hover:border-slate-200/60 dark:hover:border-slate-700/60 group"
            >
              <img src={item.icon} alt={item.name} className="size-14 object-contain group-hover:scale-105 transition-transform" />
              <p className="text-xs text-center font-medium text-slate-700 dark:text-slate-200 mt-2 break-words w-full group-hover:text-blue-600 dark:group-hover:text-blue-400">{item.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const FinderWindow = WindowWrapper(Finder, "finder");
export default FinderWindow;
