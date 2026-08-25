"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function StaggerLab() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [staggerOrigin, setStaggerOrigin] = useState<
    "start" | "center" | "end" | "edges"
  >("start");

  const [axisOrigin, setAxisOrigin] = useState<"x" | "y">("x");

  const { contextSafe } = useGSAP({
    scope: containerRef,
  });

  const runStagger = contextSafe(() => {
    gsap.killTweensOf(".stagger-pill");

    gsap.fromTo(
      ".stagger-pill",
      {
        y: 20,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: {
          grid: [3, 3],
          amount: 1,
          from: staggerOrigin,
          axis: axisOrigin,
        },
      }
    );
  });

  return (
    <div
      ref={containerRef}
      className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full w-full"
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-violet-600 bg-violet-50 px-2.5 py-1 rounded-md border border-violet-100">
            2. Stagger Orchestration
          </span>

          <button
            onClick={runStagger}
            className="px-3.5 py-1.5 bg-violet-600 hover:bg-violet-700 active:scale-95 text-white text-xs font-semibold rounded-lg transition-all shadow-sm"
          >
            Run Stagger
          </button>
        </div>

        {/* Stage */}
        <div className="min-h-[220px] sm:min-h-[260px] bg-slate-50/80 border border-slate-100 rounded-xl grid grid-cols-3 place-items-center gap-3 p-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <div
              key={n}
              className="stagger-pill w-11 h-14 rounded-xl bg-violet-600 text-white font-mono text-xs flex items-center justify-center font-bold shadow-sm"
            >
              {n}
            </div>
          ))}
        </div>

        {/* Distribution / From */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            Stagger From
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(["start", "center", "end", "edges"] as const).map((origin) => (
              <button
                key={origin}
                onClick={() => setStaggerOrigin(origin)}
                className={`py-2 rounded-lg border text-xs font-mono capitalize transition-all ${
                  staggerOrigin === origin
                    ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {origin}
              </button>
            ))}
          </div>
        </div>

        {/* Axis */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            Axis Constraint
          </label>

          <div className="grid grid-cols-2 gap-2">
            {(["x", "y"] as const).map((axis) => (
              <button
                key={axis}
                onClick={() => setAxisOrigin(axis)}
                className={`py-2 rounded-lg border text-xs font-mono uppercase transition-all ${
                  axisOrigin === axis
                    ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                Axis {axis}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Info Box */}
      <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
        <p className="text-[11px] text-slate-500 leading-relaxed">
          <span className="font-semibold text-slate-700">Grid Staggering:</span>{" "}
          Configure 2D matrix delay patterns with origin coordinates and dimensional axis filtering.
        </p>
      </div>
    </div>
  );
}