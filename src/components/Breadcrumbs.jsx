import React from "react";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import { locations } from "#constants";
import { ChevronRight, Folder, FileText, Image as ImageIcon, Globe, FileCode, HardDrive } from "lucide-react";

/**
 * Resolves the complete hierarchical path array starting with "samir >" for any project or file item.
 */
export const getBreadcrumbPath = (targetItemOrLocation) => {
  const rootSegment = { name: "samir", location: locations.work, kind: "folder" };

  if (!targetItemOrLocation) return [rootSegment];

  const topLocations = Object.values(locations);

  // Check top-level locations (e.g. Work/Projects, About, Lab, Resume, Trash)
  const matchedTop = topLocations.find(
    (loc) => loc.id === targetItemOrLocation.id || loc.type === targetItemOrLocation.type || loc.name === targetItemOrLocation.name
  );

  if (matchedTop && targetItemOrLocation.type) {
    return [
      rootSegment,
      { name: matchedTop.name, location: matchedTop, kind: "folder" },
    ];
  }

  // Search inside top locations
  for (const topLoc of topLocations) {
    if (!topLoc.children) continue;

    // Direct child of top location (e.g. project folder or direct file)
    const directChild = topLoc.children.find(
      (c) => c.id === targetItemOrLocation.id || c.name === targetItemOrLocation.name
    );

    if (directChild) {
      return [
        rootSegment,
        { name: topLoc.name, location: topLoc, kind: "folder" },
        {
          name: directChild.name,
          location: directChild.kind === "folder" ? directChild : null,
          item: directChild,
          kind: directChild.kind,
          fileType: directChild.fileType,
        },
      ];
    }

    // Nested child inside project subfolder (e.g. About.txt inside OmniServe folder)
    for (const parentFolder of topLoc.children) {
      if (parentFolder.children) {
        const nestedChild = parentFolder.children.find(
          (c) => c.id === targetItemOrLocation.id || c.name === targetItemOrLocation.name
        );
        if (nestedChild) {
          return [
            rootSegment,
            { name: topLoc.name, location: topLoc, kind: "folder" },
            { name: parentFolder.name, location: parentFolder, kind: "folder" },
            {
              name: nestedChild.name,
              location: null,
              item: nestedChild,
              kind: nestedChild.kind,
              fileType: nestedChild.fileType,
            },
          ];
        }
      }
    }
  }

  return [
    rootSegment,
    { name: targetItemOrLocation.name ?? "Item", location: null, kind: targetItemOrLocation.kind ?? "folder" },
  ];
};

const getIconForSegment = (segment, isFirst) => {
  if (isFirst) {
    return <HardDrive size={14} className="text-blue-500 shrink-0" />;
  }
  if (segment.kind === "folder" || segment.location) {
    return <Folder size={14} className="text-amber-500 shrink-0" />;
  }
  if (segment.fileType === "img") {
    return <ImageIcon size={14} className="text-purple-500 shrink-0" />;
  }
  if (segment.fileType === "url") {
    return <Globe size={14} className="text-blue-500 shrink-0" />;
  }
  if (segment.fileType === "pdf") {
    return <FileCode size={14} className="text-red-500 shrink-0" />;
  }
  return <FileText size={14} className="text-cyan-500 shrink-0" />;
};

const Breadcrumbs = ({ item, className = "" }) => {
  const { setActiveLocation } = useLocationStore();
  const { openWindow } = useWindowStore();

  const path = getBreadcrumbPath(item);

  if (!path || path.length === 0) return null;

  const handleClickSegment = (segment, isLast) => {
    if (segment.location) {
      // Direct back navigation to parent folder or root location
      setActiveLocation(segment.location);
      openWindow("finder");
    } else if (segment.item && !isLast) {
      if (segment.item.kind === "folder") {
        setActiveLocation(segment.item);
        openWindow("finder");
      } else {
        openWindow(`${segment.item.fileType}${segment.item.kind}`, segment.item);
      }
    }
  };

  return (
    <nav className={`flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300 px-2 py-0.5 select-none overflow-x-auto hide-scrollbar ${className}`}>
      {path.map((segment, index) => {
        const isLast = index === path.length - 1;
        const isClickable = Boolean(segment.location || (segment.item && !isLast));

        return (
          <React.Fragment key={`${segment.name}-${index}`}>
            {index > 0 && (
              <ChevronRight size={13} className="text-slate-400 shrink-0 mx-0.5" />
            )}
            <button
              type="button"
              onClick={() => handleClickSegment(segment, isLast)}
              disabled={!isClickable}
              className={`flex items-center gap-1.5 px-2 py-1 rounded-md transition-all duration-150 ${
                isClickable
                  ? "hover:bg-blue-100/80 dark:hover:bg-blue-900/40 hover:text-blue-600 dark:hover:text-blue-400 font-medium cursor-pointer"
                  : "font-bold text-slate-900 dark:text-white cursor-default opacity-95"
              }`}
              title={isClickable ? `Click to navigate back to ${segment.name}` : segment.name}
            >
              {getIconForSegment(segment, index === 0)}
              <span className="truncate max-w-[180px] sm:max-w-[280px]">{segment.name}</span>
            </button>
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
