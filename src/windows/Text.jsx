import WindowWrapper from "#hoc/windowWrapper";
import { WindowControls, Breadcrumbs } from "#components";
import useWindowStore from "#store/window";
import React from "react";

const Text = () => {
  const { windows } = useWindowStore();
  const data = windows.txtfile?.data;

  if (!data) return null;

  const { name, image, subtitle, description } = data;

  return (
    <div className="flex flex-col w-full h-full min-w-[360px] min-h-[250px] bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden">
      <div id="window-header" className="flex items-center justify-between px-4 py-2 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700/80 shrink-0 select-none">
        <WindowControls target="txtfile" />
        <div className="flex-1 px-3 overflow-hidden">
          <Breadcrumbs item={data} />
        </div>
      </div>

      <div className="p-6 space-y-6 bg-white dark:bg-slate-900 overflow-y-auto flex-1 text-slate-800 dark:text-slate-100">
        {image ? (
          <div className="w-full max-h-[340px] overflow-hidden rounded-xl shadow-md border border-slate-200 dark:border-slate-800">
            <img src={image} alt={name} className="w-full h-full object-cover object-center" />
          </div>
        ) : null}

        {subtitle ? (
          <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">{subtitle}</h3>
        ) : null}

        {Array.isArray(description) && description.length > 0 ? (
          <div className="space-y-3.5 leading-relaxed text-base text-slate-700 dark:text-slate-200 font-normal">
            {description.map((para, idx) => (
              <p key={idx} className="bg-slate-50/70 dark:bg-slate-800/60 p-3.5 rounded-lg border border-slate-200/80 dark:border-slate-700/60">{para}</p>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

const TextWindow = WindowWrapper(Text, "txtfile");

export default TextWindow;
