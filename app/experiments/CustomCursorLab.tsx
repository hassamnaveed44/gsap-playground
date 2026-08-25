"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function CustomCursorLab() {
  const arenaRef = useRef<HTMLDivElement>(null);

  const { contextSafe } = useGSAP({ scope: arenaRef });

  const handleMouseMove = contextSafe((e: React.MouseEvent<HTMLDivElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    const targetX = e.clientX - bounds.left;
    const targetY = e.clientY - bounds.top;

    gsap.to(".cursor-follower", {
      x: targetX,
      y: targetY,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  const handleMouseEnterCard = contextSafe((scale: number, isHovered: boolean) => {
    gsap.to(".cursor-follower", {
      scale: scale,
      backgroundColor: isHovered ? "rgba(99, 102, 241, 0.4)" : "rgba(15, 23, 42, 0.8)",
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  return (
    <div
      ref={arenaRef}
      onMouseMove={handleMouseMove}
      className="relative bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm overflow-hidden select-none cursor-none min-h-[220px] flex flex-col justify-between h-full w-full"
    >
      {/* Follower Dot */}
      <div className="cursor-follower pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/80 backdrop-blur-[1px] z-50 transition-colors" />

      <div className="flex items-center justify-between mb-6">
        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 font-mono">
          Custom Cursor & Smooth Lag
        </span>
        <span className="text-xs text-slate-400">Move mouse inside this box</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "Hover Card A", expand: 2.2 },
          { title: "Hover Card B", expand: 3.0 },
          { title: "Hover Card C", expand: 1.5 },
        ].map((card, i) => (
          <div
            key={i}
            onMouseEnter={() => handleMouseEnterCard(card.expand, true)}
            onMouseLeave={() => handleMouseEnterCard(1, false)}
            className="p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-indigo-200 transition-colors text-center"
          >
            <p className="text-xs font-semibold text-slate-700">{card.title}</p>
            <p className="text-[10px] text-slate-400 mt-1">Scale x{card.expand}</p>
          </div>
        ))}
      </div>
    </div>
  );
}