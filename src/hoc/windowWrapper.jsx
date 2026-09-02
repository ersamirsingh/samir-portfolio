import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import Draggable from "gsap/Draggable";
import clsx from "clsx";

const DEFAULT_DIMENSIONS = {
  finder: { width: 840, height: 530, top: "7vh", left: "10vw" },
  safari: { width: 840, height: 530, top: "9vh", left: "12vw" },
  photos: { width: 780, height: 500, top: "11vh", left: "14vw" },
  terminal: { width: 750, height: 490, top: "8vh", left: "9vw" },
  contact: { width: 680, height: 510, top: "12vh", left: "18vw" },
  resume: { width: 740, height: 630, top: "5vh", left: "19vw" },
  txtfile: { width: 640, height: 490, top: "10vh", left: "22vw" },
  imgfile: { width: 700, height: 510, top: "10vh", left: "16vw" },
};

const WindowWrapper = (Component, windowKey) => {
  const Wrapped = (props) => {
    const { focusWindow, windows } = useWindowStore();
    const windowState = windows[windowKey] ?? {};
    const { isOpen, zIndex, isMaximized } = windowState;
    const ref = useRef(null);
    const wasOpenRef = useRef(false);
    const [isResizing, setIsResizing] = useState(false);
    const resizeCursorRef = useRef("se-resize");

    const initial = DEFAULT_DIMENSIONS[windowKey] ?? {
      width: 760,
      height: 510,
      top: "10vh",
      left: "14vw",
    };

    // ─── Open / Close genie animation ───────────────────────────────────────
    useGSAP(() => {
      const el = ref.current;
      if (!el) return;

      if (isOpen && !wasOpenRef.current) {
        el.style.display = "flex";
        el.style.pointerEvents = "auto";
        focusWindow(windowKey);
        gsap.fromTo(
          el,
          { scale: 0.65, opacity: 0, y: 35 },
          { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.2)" }
        );
        wasOpenRef.current = true;
      }

      if (!isOpen && wasOpenRef.current) {
        el.style.pointerEvents = "none";
        const dockIcon = document.querySelector(
          `[aria-label="${getDockLabel(windowKey)}"]`
        );

        if (dockIcon) {
          const iconRect = dockIcon.getBoundingClientRect();
          const elRect = el.getBoundingClientRect();
          const targetX = iconRect.left + iconRect.width / 2 - (elRect.left + elRect.width / 2);
          const targetY = iconRect.top + iconRect.height / 2 - (elRect.top + elRect.height / 2);

          gsap.to(el, {
            x: `+=${targetX}`,
            y: `+=${targetY}`,
            scale: 0.08,
            opacity: 0,
            duration: 0.35,
            ease: "power3.in",
            onComplete: () => {
              el.style.display = "none";
              gsap.set(el, { x: 0, y: 0, scale: 1, opacity: 1 });
              wasOpenRef.current = false;
            },
          });
        } else {
          gsap.to(el, {
            scale: 0.55,
            opacity: 0,
            y: 30,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => {
              el.style.display = "none";
              gsap.set(el, { scale: 1, opacity: 1, y: 0 });
              wasOpenRef.current = false;
            },
          });
        }
      }
    }, [isOpen]);

    // ─── GSAP Draggable (strictly on window-header) ──────────────────────────
    useGSAP(() => {
      const el = ref.current;
      if (!el) return;

      const header = el.querySelector("#window-header");
      if (!header) return;

      const [instance] = Draggable.create(el, {
        trigger: header,
        cancel: "#window-controls, button, input, a",
        onPress: () => focusWindow(windowKey),
        onDragEnd: function () {
          gsap.to(el, { scale: 1, duration: 0.15, ease: "power2.out" });
        },
      });
      return () => instance.kill();
    });

    // ─── Initial display sync ─────────────────────────────────────────────
    useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return;
      if (!isOpen && !wasOpenRef.current) {
        el.style.display = "none";
      }
    }, [isOpen]);

    // ─── Fine Width & Height Adjustment Toolbar (+W / -W / +H / -H) ────────
    const adjustDimension = (deltaW, deltaH) => {
      focusWindow(windowKey);
      const el = ref.current;
      if (!el) return;

      const currentW = el.offsetWidth;
      const currentH = el.offsetHeight;

      const newW = Math.max(360, currentW + deltaW);
      const newH = Math.max(240, currentH + deltaH);

      el.style.width = `${newW}px`;
      el.style.height = `${newH}px`;
    };

    // ─── Robust Mouse Drag Window Resizing ────────────────────────────────
    const handleResizeMouseDown = (e, direction) => {
      e.preventDefault();
      e.stopPropagation();
      focusWindow(windowKey);

      const el = ref.current;
      if (!el) return;

      resizeCursorRef.current = `${direction}-resize`;
      setIsResizing(true);

      const startX = e.clientX;
      const startY = e.clientY;
      const startWidth = el.offsetWidth;
      const startHeight = el.offsetHeight;
      const startLeft = el.offsetLeft;
      const startTop = el.offsetTop;

      const onMouseMove = (moveEvent) => {
        moveEvent.preventDefault();

        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;

        if (direction.includes("e")) {
          const newWidth = Math.max(340, startWidth + dx);
          el.style.width = `${newWidth}px`;
        }
        if (direction.includes("s")) {
          const newHeight = Math.max(220, startHeight + dy);
          el.style.height = `${newHeight}px`;
        }
        if (direction.includes("w")) {
          const newWidth = Math.max(340, startWidth - dx);
          if (newWidth > 340) {
            el.style.width = `${newWidth}px`;
            el.style.left = `${startLeft + dx}px`;
          }
        }
        if (direction.includes("n")) {
          const newHeight = Math.max(220, startHeight - dy);
          if (newHeight > 220) {
            el.style.height = `${newHeight}px`;
            el.style.top = `${startTop + dy}px`;
          }
        }
      };

      const onMouseUp = () => {
        setIsResizing(false);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
      };

      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
    };

    return (
      <>
        {/* Fullscreen Backdrop Overlay during active resize so iframes & images never drop mouse drag */}
        {isResizing && (
          <div
            className="fixed inset-0 z-[99999] select-none"
            style={{ cursor: resizeCursorRef.current }}
          />
        )}

        <section
          id={windowKey}
          ref={ref}
          onMouseDown={() => focusWindow(windowKey)}
          style={{
            zIndex,
            display: "none",
            width: initial.width,
            height: initial.height,
            top: initial.top,
            left: initial.left,
          }}
          className={clsx(
            "absolute flex flex-col select-none group/window rounded-2xl shadow-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800",
            isMaximized && "!w-[450px] !h-[330px] !top-[25vh] !left-[30vw] !transform-none transition-all duration-300 shadow-amber-500/10 ring-2 ring-amber-500/30"
          )}
        >
          <Component {...props} />

          {/* Quick Width / Height Adjust Toolbar (+W / -W / +H / -H) */}
          <div className="absolute top-2 right-14 flex items-center gap-1 bg-slate-200/80 dark:bg-slate-800/80 px-2 py-0.5 rounded-lg text-[10px] font-bold text-slate-700 dark:text-slate-300 opacity-0 group-hover/window:opacity-100 transition-opacity z-[120]">
            <span className="text-slate-400 mr-0.5">Adjust:</span>
            <button
              onClick={() => adjustDimension(70, 0)}
              className="px-1 py-0.2 hover:bg-white dark:hover:bg-slate-700 rounded cursor-pointer"
              title="Increase Width (+70px)"
            >
              +W
            </button>
            <button
              onClick={() => adjustDimension(-70, 0)}
              className="px-1 py-0.2 hover:bg-white dark:hover:bg-slate-700 rounded cursor-pointer"
              title="Decrease Width (-70px)"
            >
              -W
            </button>
            <span className="text-slate-400 mx-0.5">|</span>
            <button
              onClick={() => adjustDimension(0, 70)}
              className="px-1 py-0.2 hover:bg-white dark:hover:bg-slate-700 rounded cursor-pointer"
              title="Increase Height (+70px)"
            >
              +H
            </button>
            <button
              onClick={() => adjustDimension(0, -70)}
              className="px-1 py-0.2 hover:bg-white dark:hover:bg-slate-700 rounded cursor-pointer"
              title="Decrease Height (-70px)"
            >
              -H
            </button>
          </div>

          {/* 8-Direction Resizable Border Handles */}
          <div onMouseDown={(e) => handleResizeMouseDown(e, "n")} className="absolute top-0 left-0 w-full h-3 cursor-n-resize z-[200] bg-transparent" title="Drag edge to resize height" />
          <div onMouseDown={(e) => handleResizeMouseDown(e, "s")} className="absolute bottom-0 left-0 w-full h-3 cursor-s-resize z-[200] bg-transparent hover:bg-blue-500/40 transition-colors" title="Drag edge to resize height" />
          <div onMouseDown={(e) => handleResizeMouseDown(e, "e")} className="absolute top-0 right-0 w-3 h-full cursor-e-resize z-[200] bg-transparent hover:bg-blue-500/40 transition-colors" title="Drag edge to resize width" />
          <div onMouseDown={(e) => handleResizeMouseDown(e, "w")} className="absolute top-0 left-0 w-3 h-full cursor-w-resize z-[200] bg-transparent" title="Drag edge to resize width" />

          {/* Corner Grips */}
          <div onMouseDown={(e) => handleResizeMouseDown(e, "ne")} className="absolute top-0 right-0 size-6 cursor-ne-resize z-[201] bg-transparent" />
          <div onMouseDown={(e) => handleResizeMouseDown(e, "nw")} className="absolute top-0 left-0 size-6 cursor-nw-resize z-[201] bg-transparent" />
          <div onMouseDown={(e) => handleResizeMouseDown(e, "sw")} className="absolute bottom-0 left-0 size-6 cursor-sw-resize z-[201] bg-transparent" />
          
          {/* Bottom-Right Corner Grip Icon */}
          <div
            onMouseDown={(e) => handleResizeMouseDown(e, "se")}
            className="absolute bottom-0 right-0 size-7 cursor-se-resize flex items-end justify-end p-1 z-[202] opacity-70 hover:opacity-100 transition-opacity bg-transparent"
            title="Drag corner to reshape window"
          >
            <svg className="size-4 text-slate-400 hover:text-blue-500" viewBox="0 0 16 16" fill="currentColor">
              <path d="M14 14H12V12H14V14ZM14 10H12V8H14V10ZM10 14H8V12H10V14ZM14 6H12V4H14V6ZM6 14H4V12H6V14Z" />
            </svg>
          </div>
        </section>
      </>
    );
  };

  Wrapped.displayName = `WindowWrapper(${
    Component.displayName || Component.name || "Component"
  })`;

  return Wrapped;
};

const getDockLabel = (key) => {
  const map = {
    finder: "Projects",
    safari: "Lab",
    photos: "Gallery",
    contact: "Contact",
    terminal: "Skills",
    resume: "Resume",
    txtfile: "Projects",
    imgfile: "Projects",
  };
  return map[key] ?? key;
};

export default WindowWrapper;
