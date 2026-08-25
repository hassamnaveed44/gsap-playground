"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function TimelineLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      // Create the timeline once when the component mounts
      const timeline = gsap.timeline({ paused: true });

      timeline
        .to(".step-1", {
          x: 80,
          duration: 0.6,
        })
        .to(
          ".step-2",
          {
            scale: 1.25,
            duration: 0.6,
          },
          "-=0.2"
        )
        .to(
          ".step-3",
          {
            rotation: 180,
            duration: 0.6,
          },
          "<"
        );

      tlRef.current = timeline;
    },
    {
      scope: containerRef,
    }
  );

  const handleAction = (
    action: "play" | "pause" | "reverse" | "restart"
  ) => {
    const timeline = tlRef.current;

    if (!timeline) return;

    if (action === "play") {
      timeline.play();
    }

    if (action === "pause") {
      timeline.pause();
    }

    if (action === "reverse") {
      timeline.reverse();
    }

    if (action === "restart") {
      timeline.restart();
    }
  };

  return (
    <div
      ref={containerRef}
      className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
          3. Timeline Synchronization
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => handleAction("play")}
            className="px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition-all"
          >
            Play
          </button>

          <button
            onClick={() => handleAction("pause")}
            className="px-3 py-1.5 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-all"
          >
            Pause
          </button>

          <button
            onClick={() => handleAction("reverse")}
            className="px-3 py-1.5 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-all"
          >
            Reverse
          </button>

          <button
            onClick={() => handleAction("restart")}
            className="px-3 py-1.5 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-all"
          >
            Restart
          </button>
        </div>
      </div>

      {/* Stage */}
      <div className="h-32 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-around px-6">
        <div className="step-1 w-12 h-12 rounded-xl bg-indigo-600 text-white text-xs font-mono flex items-center justify-center font-bold shadow">
          1
        </div>

        <div className="step-2 w-12 h-12 rounded-xl bg-slate-800 text-white text-xs font-mono flex items-center justify-center font-bold shadow">
          2
        </div>

        <div className="step-3 w-12 h-12 rounded-xl bg-emerald-600 text-white text-xs font-mono flex items-center justify-center font-bold shadow">
          3
        </div>
      </div>
    </div>
  );
}