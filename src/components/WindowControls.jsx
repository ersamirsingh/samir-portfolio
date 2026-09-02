import useWindowStore from "#store/window.js";
import React from "react";

const WindowControls = ({ target }) => {
  const { closeWindow, toggleMaximizeWindow } = useWindowStore();

  return (
    <div
      id="window-controls"
      onMouseDown={(e) => {
        e.stopPropagation();
      }}
      onTouchStart={(e) => {
        e.stopPropagation();
      }}
      className="flex items-center gap-2 select-none z-[150] shrink-0 p-0.5"
    >
      <button
        type="button"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          closeWindow(target);
        }}
        className="close cursor-pointer size-3.5 rounded-full bg-red-500 hover:bg-red-600 transition-all hover:scale-115 active:scale-95 shadow-sm"
        title="Close Window"
      />
      <button
        type="button"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          closeWindow(target);
        }}
        className="minimize cursor-pointer size-3.5 rounded-full bg-amber-500 hover:bg-amber-600 transition-all hover:scale-115 active:scale-95 shadow-sm"
        title="Minimize Window"
      />
      <button
        type="button"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          toggleMaximizeWindow(target);
        }}
        className="maximize cursor-pointer size-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 transition-all hover:scale-115 active:scale-95 shadow-sm"
        title="Compact Mode (Decrease Width & Height) / Restore"
      />
    </div>
  );
};

export default WindowControls;
