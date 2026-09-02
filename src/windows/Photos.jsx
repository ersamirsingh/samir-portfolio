import { WindowControls, Breadcrumbs } from "#components";
import { gallery, photosLinks } from "#constants";
import useWindowStore from "#store/window";
import { Search } from "lucide-react";
import React from "react";
import WindowWrapper from "#hoc/windowWrapper";

const Photos = () => {
  const { openWindow } = useWindowStore();
  return (
    <div className="flex flex-col w-full h-full min-w-[520px] min-h-[380px] bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden">
      <div id="window-header" className="flex items-center justify-between px-4 py-2 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-800 shrink-0 select-none">
        <WindowControls target="photos" />
        <div className="flex-1 px-3 overflow-hidden">
          <Breadcrumbs item={{ name: "Gallery", kind: "folder" }} />
        </div>
        <Search className="size-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer" />
      </div>
      <div className="flex w-full flex-1 overflow-hidden bg-white dark:bg-slate-900">
        <div className="w-48 bg-slate-50 dark:bg-slate-950/60 border-r border-slate-200 dark:border-slate-800 flex flex-col p-3 shrink-0">
          <h2 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 mb-2">Photos Library</h2>
          <ul className="space-y-0.5">
            {photosLinks.map(({ id, icon, title }, idx) => (
              <li key={id} className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg cursor-pointer text-xs font-medium ${idx === 0 ? "bg-blue-600 text-white shadow-sm" : "text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"}`}>
                <img src={icon} alt={title} className="w-4 h-4 object-contain" />
                <p>{title}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-1 p-5 overflow-y-auto bg-slate-100 dark:bg-slate-900">
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {gallery.map(({ id, img }) => (
              <li
                key={id}
                onClick={() =>
                  openWindow("imgfile", {
                    id,
                    name: `Gallery photo ${id}`,
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    imageUrl: img,
                  }, {
                    parentWindowKey: "photos",
                  })
                }
                className="cursor-pointer group overflow-hidden rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 shadow-md aspect-video"
              >
                <img src={img} alt={`Gallery image ${id}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const PhotosWindow = WindowWrapper(Photos, "photos");
PhotosWindow.displayName = "Photos";

export default PhotosWindow;
