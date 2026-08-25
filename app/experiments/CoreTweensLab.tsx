"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function CoreTweensLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // 1. Hook up your state controls here
  const [xVal, setXVal] = useState<number>(120);
  const [easeType, setEaseType] = useState<string>("power2.out");

  const { contextSafe } = useGSAP({ scope: containerRef });

  const runAnimation = contextSafe(() => {
    gsap.killTweensOf(".tween-box");
    
    // Reset baseline
    gsap.set(".tween-box", { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });

    // 2. TODO: Implement your GSAP tween here
    gsap.to(".tween-box", {
      x: xVal,
      duration: 0.8,
      ease: easeType,
    });
  });

  return (
    <div ref={containerRef} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
            1. Tweens & Transforms
          </span>
          <button
            onClick={runAnimation}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-semibold rounded-lg transition-all"
          >
            Run Tween
          </button>
        </div>

        {/* Stage */}
        <div className="h-32 bg-slate-50 border border-slate-100 rounded-xl flex items-center px-6 mb-4 overflow-hidden">
          <div className="tween-box w-12 h-12 rounded-xl bg-indigo-600 text-white font-medium text-xs flex items-center justify-center shadow-md">
            Box
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-3 text-xs text-slate-700">
          <div>
            <div className="flex justify-between text-slate-500 mb-1">
              <span>x offset: {xVal}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="200"
              value={xVal}
              onChange={(e) => setXVal(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}