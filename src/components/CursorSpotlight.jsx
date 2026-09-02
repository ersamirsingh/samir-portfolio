import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const CursorSpotlight = () => {
  const spotRef = useRef(null);

  useEffect(() => {
    const spot = spotRef.current;
    if (!spot) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    // Use GSAP's ultra-fast quickTo for 120fps zero-lag hardware accelerated tracking
    const xTo = gsap.quickTo(spot, "x", { duration: 0.04, ease: "power3.out" });
    const yTo = gsap.quickTo(spot, "y", { duration: 0.04, ease: "power3.out" });

    gsap.set(spot, {
      x: mouseX,
      y: mouseY,
      xPercent: -50,
      yPercent: -50,
      scale: 1,
    });

    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);

      // Check if hovering interactive element for subtle dynamic feedback
      const target = e.target;
      const isInteractive =
        target &&
        (target.closest("button") ||
          target.closest("a") ||
          target.closest(".cursor-pointer") ||
          target.closest("input") ||
          target.closest("textarea"));

      if (isInteractive) {
        gsap.to(spot, {
          scale: 1.15,
          opacity: 0.85,
          duration: 0.2,
          overwrite: "auto",
        });
      } else {
        gsap.to(spot, {
          scale: 1,
          opacity: 0.65,
          duration: 0.2,
          overwrite: "auto",
        });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={spotRef}
      className="pointer-events-none fixed top-0 left-0 z-[1] will-change-transform opacity-65 dark:opacity-80"
      style={{
        width: 550,
        height: 550,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, rgba(147, 51, 234, 0.05) 45%, transparent 70%)",
        mixBlendMode: "screen",
      }}
    />
  );
};

export default CursorSpotlight;
