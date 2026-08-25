"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function EasingSpectrumLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [easeType, setEaseType] = useState<"in" | "out" | "inOut">("out");
  const [duration, setDuration] = useState<number>(1.2);
  const [customEase, setCustomEase] = useState<string>("power");

  const { contextSafe } = useGSAP({ scope: containerRef });

  const runComparison = contextSafe(() => {
    // Reset positions
    gsap.set(".ease-ball", { x: 0 });

    if (customEase === "power") {
      const powers = [1, 2, 3, 4];
      powers.forEach((power) => {
        gsap.to(`.ball-p${power}`, {
          x: 200,
          duration: duration,
          ease: `power${power}.${easeType}`,
        });
      });
    } else {
      const presets = [
        `back.${easeType}(1.7)`,
        `bounce.${easeType}`,
        `elastic.${easeType}(1, 0.3)`,
        `power3.${easeType}`,
      ];
      presets.forEach((preset, idx) => {
        gsap.to(`.ball-p${idx + 1}`, {
          x: 200,
          duration: duration,
          ease: preset,
        });
      });
    }
  });

  return (
    <div
      ref={containerRef}
      className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full w-full"
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-100 font-mono">
            3. Easing & Curves Spectrum
          </span>
          <button
            onClick={runComparison}
            className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 active:scale-95 text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
          >
            Compare Curves
          </button>
        </div>

        {/* Multi-track comparison stage */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-2.5">
          {[1, 2, 3, 4].map((power) => {
            const label =
              customEase === "power"
                ? `power${power}.${easeType}`
                : power === 1
                ? `back.${easeType}`
                : power === 2
                ? `bounce.${easeType}`
                : power === 3
                ? `elastic.${easeType}`
                : `power3.${easeType}`;

            return (
              <div key={power} className="flex items-center gap-3">
                <span className="text-[10px] font-mono text-slate-500 w-24 truncate">
                  {label}
                </span>
                <div className="flex-1 relative h-6 bg-slate-200/60 rounded-full flex items-center px-1 overflow-hidden">
                  <div
                    className={`ease-ball ball-p${power} w-4 h-4 rounded-full bg-amber-500 shadow-sm`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Curve Family Switcher */}
          <div className="p-3 bg-slate-50/70 border border-slate-100 rounded-xl space-y-1.5">
            <label className="block text-[11px] font-semibold text-slate-700">Curve Family</label>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => setCustomEase("power")}
                className={`py-1 rounded text-[11px] font-mono ${
                  customEase === "power"
                    ? "bg-amber-600 text-white"
                    : "bg-white text-slate-600 border border-slate-200"
                }`}
              >
                Power 1–4
              </button>
              <button
                onClick={() => setCustomEase("physics")}
                className={`py-1 rounded text-[11px] font-mono ${
                  customEase === "physics"
                    ? "bg-amber-600 text-white"
                    : "bg-white text-slate-600 border border-slate-200"
                }`}
              >
                Physics Presets
              </button>
            </div>
          </div>

          {/* Ease Mode */}
          <div className="p-3 bg-slate-50/70 border border-slate-100 rounded-xl space-y-1.5">
            <label className="block text-[11px] font-semibold text-slate-700">Ease Direction</label>
            <div className="grid grid-cols-3 gap-1">
              {(["out", "in", "inOut"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setEaseType(mode)}
                  className={`py-1 rounded text-[11px] font-mono capitalize transition-all ${
                    easeType === mode
                      ? "bg-amber-600 text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  .{mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Duration Control */}
        <div className="p-3 bg-slate-50/70 border border-slate-100 rounded-xl flex items-center gap-3">
          <label className="text-[11px] font-semibold text-slate-700 shrink-0">Duration: {duration}s</label>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </div>
      </div>

      {/* Footer Info Box */}
      <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100">
        <p className="text-[11px] text-slate-500 leading-relaxed">
          <span className="font-semibold text-slate-700 font-mono">Easing Math:</span> GSAP ease curves manipulate velocity progression. <code className="text-amber-600">.out</code> decelerates near target, <code className="text-amber-600">.in</code> accelerates out of rest.
        </p>
      </div>
    </div>
  );
}