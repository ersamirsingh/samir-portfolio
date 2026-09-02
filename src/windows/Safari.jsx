import { WindowControls, Breadcrumbs } from "#components";
import { locations } from "#constants";
import WindowWrapper from "#hoc/windowWrapper";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import { Search } from "lucide-react";
import React, { useEffect } from "react";
import clsx from "clsx";

const getItemKey = (item) => item.type ?? `${item.kind}-${item.fileType ?? "folder"}-${item.name}`;

const Safari = () => {
  const { activeLocation, setActiveLocation } = useLocationStore();
  const { openWindow } = useWindowStore();

  useEffect(() => {
    setActiveLocation(locations.lab);
  }, [setActiveLocation]);

  const renderList = (title, items) => (
    <div className="space-y-1">
      <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 mb-1">{title}</h3>
      <ul className="space-y-0.5">
        {items.map((item) => (
          <li
            key={getItemKey(item)}
            onClick={() => setActiveLocation(item)}
            className={clsx(
              "flex items-center gap-2 px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors text-xs font-medium",
              item === activeLocation
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
            )}
          >
            <img src={item.icon} className="w-4 h-4 object-contain" alt={item.name} />
            <p className="truncate">{item.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );

  const openItem = (item) => {
    if (item.fileType === "pdf") {
      return openWindow("resume", null, { parentWindowKey: "safari" });
    }
    if (item.kind === "folder") return setActiveLocation(item);
    if (["fig", "url"].includes(item.fileType) && item.href)
      return window.open(item.href, "_blank");

    return openWindow(`${item.fileType}${item.kind}`, item, {
      parentWindowKey: "safari",
    });
  };

  return (
    <div className="flex flex-col w-full h-full min-w-[500px] min-h-[350px] bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden">
      <div id="window-header" className="flex items-center justify-between px-4 py-2 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-800 shrink-0 select-none">
        <WindowControls target="safari" />
        <div className="flex-1 px-3 overflow-hidden">
          <Breadcrumbs item={activeLocation} />
        </div>
        <Search className="size-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer" />
      </div>

      <div className="bg-white dark:bg-slate-900 flex flex-1 overflow-hidden">
        <div className="w-52 bg-slate-50 dark:bg-slate-950/60 border-r border-slate-200 dark:border-slate-800 flex flex-col p-3 space-y-4 shrink-0 overflow-y-auto">
          {renderList("Experiment Lab", [locations.lab])}
          {renderList("Experiments", locations.lab.children)}
        </div>
        <ul className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 content-start gap-6 p-6 bg-white dark:bg-slate-900 overflow-y-auto">
          {activeLocation?.children?.map((item) => (
            <li
              key={`${activeLocation.name}-${getItemKey(item)}`}
              onClick={() => openItem(item)}
              className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 cursor-pointer transition-all border border-transparent hover:border-slate-200/60 dark:hover:border-slate-700/60 group"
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

const SafariWindow = WindowWrapper(Safari, "safari");
export default SafariWindow;
