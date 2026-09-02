import { navIcons, navLinks, locations } from "#constants";
import React, { useEffect, useRef, useState } from "react";
import dayjs from "dayjs";
import useWindowStore from "#store/window";
import useLocationStore from "#store/location";
import useSpotlightStore from "#store/spotlight";
import useThemeStore from "#store/theme";
import { Sun, Moon } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Navbar = () => {
  const { openWindow } = useWindowStore();
  const { setActiveLocation } = useLocationStore();
  const { openSpotlight } = useSpotlightStore();
  const { theme, setTheme } = useThemeStore();

  const [currentTime, setCurrentTime] = useState(dayjs().format("ddd MMM D h:mm A"));

  const navRef = useRef(null);

  // Entrance animation
  useGSAP(() => {
    gsap.fromTo(
      navRef.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", delay: 0.05 }
    );
  }, []);

  // Real-time Dynamic Clock Update
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(dayjs().format("ddd MMM D h:mm A"));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNavClick = (name, type) => {
    if (name === "About") {
      openWindow("about");
    } else if (name === "Projects") {
      setActiveLocation(locations.work);
      openWindow("finder");
    } else {
      openWindow(type);
    }
  };

  const handleIconClick = (id) => {
    if (id === 2) {
      openSpotlight();
    } else if (id === 3) {
      openWindow("about");
    }
  };

  const isDark = theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <nav ref={navRef} style={{ opacity: 0 }} className="flex items-center justify-between px-4 py-1.5 bg-slate-900/80 dark:bg-slate-950/90 backdrop-blur-2xl border-b border-white/10 select-none text-white z-[999]">
      {/* Brand & Logo (Clicking opens Samir's About Me Showcase Window) */}
      <div className="flex items-center gap-4">
        <div
          onClick={() => openWindow("about")}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity group"
          title="Open Samir's Profile Showcase & Academic Honors"
        >
          <img src="/images/logo.svg" alt="logo" className="size-5 group-hover:scale-110 transition-transform" />
          <p className="font-bold text-white text-sm tracking-tight group-hover:text-blue-400">Samir's Portfolio</p>
        </div>

        <ul className="flex items-center gap-1">
          {navLinks.map(({ id, name, type }) => (
            <li
              key={id}
              onClick={() => handleNavClick(name, type)}
              className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 cursor-pointer"
            >
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-4">
        <ul className="flex items-center gap-1">
          {navIcons.map(({ id, img }) => (
            <li
              key={id}
              onClick={() => handleIconClick(id)}
              className="rounded-lg p-1.5 transition-colors hover:bg-white/10 cursor-pointer"
              title={id === 2 ? "Spotlight Search (Cmd+K)" : id === 3 ? "Samir Profile Showcase" : undefined}
            >
              <img src={img} alt={`icon-${id}`} className="size-4 invert" />
            </li>
          ))}
        </ul>

        {/* Sliding Toggle Switch Button for Light / Dark Mode */}
        <button
          onClick={toggleTheme}
          className="relative flex items-center w-14 h-7 p-1 rounded-full bg-slate-800 dark:bg-slate-900 border border-slate-700 hover:border-slate-500 transition-all cursor-pointer shadow-inner"
          title={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
        >
          {/* Icons inside background */}
          <div className="absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none text-slate-400">
            <Sun size={12} className="text-amber-400" />
            <Moon size={12} className="text-blue-400" />
          </div>

          {/* Sliding Knob */}
          <div
            className={`relative flex items-center justify-center size-5 rounded-full shadow-md transition-transform duration-300 ${
              isDark ? "translate-x-7 bg-blue-600 text-white" : "translate-x-0 bg-amber-400 text-slate-950"
            }`}
          >
            {isDark ? (
              <Moon size={11} className="fill-white" />
            ) : (
              <Sun size={11} className="fill-slate-950" />
            )}
          </div>
        </button>

        {/* Real-time Dynamic Clock */}
        <time className="text-xs font-bold font-mono tracking-wide text-white drop-shadow-md ml-1 select-none">
          {currentTime}
        </time>
      </div>
    </nav>
  );
};

export default Navbar;
