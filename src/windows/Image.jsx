import { WindowControls, Breadcrumbs } from "#components";
import WindowWrapper from "#hoc/windowWrapper";
import useWindowStore from "#store/window";
import React from "react";

const Image = () => {
  const { windows } = useWindowStore();
  const data = windows.imgfile?.data;

  if (!data) return null;

  const { name, imageUrl } = data;

  return (
    <div className="flex flex-col w-full h-full min-w-[360px] min-h-[260px] bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden">
      <div id="window-header" className="flex items-center justify-between px-4 py-2 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700/80 shrink-0 select-none">
        <WindowControls target="imgfile" />
        <div className="flex-1 px-3 overflow-hidden">
          <Breadcrumbs item={data} />
        </div>
      </div>

      <div className="p-4 bg-slate-100 dark:bg-slate-950 flex-1 overflow-auto flex items-center justify-center">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="max-w-full max-h-full object-contain rounded-lg shadow-lg border border-slate-200 dark:border-slate-800"
          />
        ) : null}
      </div>
    </div>
  );
};

const ImageWindow = WindowWrapper(Image, "imgfile");

export default ImageWindow;
