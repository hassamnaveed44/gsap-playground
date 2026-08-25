"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function EasingSpectrumLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [easeType, setEaseType] = useState<"in" | "out" | "inOut">("out");

  const { contextSafe } = useGSAP({ scope: containerRef });

  const runComparison = contextSafe(() => {
    // Reset positions
    gsap.set(".ease-ball", { x: 0 });

    const powers = [1, 2, 3, 4];
    powers.forEach((power) => {
      gsap.to(`.ball-p${power}`, {
        x: 220,
        duration: 1.2,
        ease: `power${power}.${easeType}`,
      });
    });
  });

  return (
    <div ref={containerRef} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-100 font-mono">
            Power 1–4 Scale
          </span>
          <button
            onClick={runComparison}
            className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 active:scale-95 text-white text-xs font-semibold rounded-lg transition-all"
          >
            Compare Curves
          </button>
        </div>

        {/* Multi-track comparison stage */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mb-4 space-y-2.5">
          {[1, 2, 3, 4].map((power) => (
            <div key={power} className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-slate-400 w-16">
                power{power}.{easeType}
              </span>
              <div className="flex-1 relative h-6 bg-slate-200/50 rounded-full flex items-center px-1 overflow-hidden">
                <div
                  className={`ease-ball ball-p${power} w-4 h-4 rounded-full bg-amber-500 shadow-sm`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Direction Switcher */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">Ease Mode</label>
          <div className="grid grid-cols-3 gap-2">
            {(["out", "in", "inOut"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setEaseType(mode)}
                className={`py-1 rounded-lg border text-xs font-mono capitalize transition-all ${
                  easeType === mode
                    ? "bg-amber-600 text-white border-amber-600"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                .{mode}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}