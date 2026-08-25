"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function StaggerLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [staggerOrigin, setStaggerOrigin] = useState<"start" | "center" | "end" | "edges">("start");

  const { contextSafe } = useGSAP({ scope: containerRef });

  const runStagger = contextSafe(() => {
    // TODO: Write a stagger animation targeting all '.stagger-pill' elements
    gsap.fromTo(
      ".stagger-pill",
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: {
          each: 0.1,
          from: staggerOrigin,
        },
      }
    );
  });

  return (
    <div ref={containerRef} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold text-violet-600 bg-violet-50 px-2.5 py-1 rounded-md border border-violet-100">
            2. Stagger Orchestration
          </span>
          <button
            onClick={runStagger}
            className="px-3 py-1.5 bg-violet-600 hover:bg-violet-700 active:scale-95 text-white text-xs font-semibold rounded-lg transition-all"
          >
            Run Stagger
          </button>
        </div>

        {/* Stage */}
        <div className="h-32 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center gap-2 px-4 mb-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="stagger-pill w-9 h-12 rounded-lg bg-violet-600 text-white font-mono text-xs flex items-center justify-center font-bold shadow-sm"
            >
              {n}
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex gap-2">
          {(["start", "center", "end", "edges"] as const).map((origin) => (
            <button
              key={origin}
              onClick={() => setStaggerOrigin(origin)}
              className={`flex-1 py-1.5 rounded-lg border text-xs font-mono capitalize transition-all ${
                staggerOrigin === origin
                  ? "bg-violet-600 text-white border-violet-600"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {origin}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}