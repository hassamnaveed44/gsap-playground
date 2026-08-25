"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type PositionParameter =
  | "default"
  | "+=0.5"
  | "-=0.3"
  | "<"
  | ">"
  | "<0.2";

type TimelineAction =
  | "play"
  | "pause"
  | "reverse"
  | "restart"
  | "seekMiddle"
  | "playMiddle";

export function TimelineLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [position, setPosition] =
    useState<PositionParameter>("-=0.3");

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        paused: true,
      });

      timeline
        .to(".step-1", {
          x: 80,
          duration: 0.6,
        })
        .addLabel("middle")
        .to(
          ".step-2",
          {
            scale: 1.25,
            duration: 0.6,
          },
          position === "default" ? undefined : position
        )
        .to(
          ".step-3",
          {
            rotation: 180,
            duration: 0.6,
          },
          "<0.2"
        );

      tlRef.current = timeline;

      return () => {
        timeline.kill();
      };
    },
    {
      scope: containerRef,
      dependencies: [position],
      revertOnUpdate: true,
    }
  );

  const handleAction = (action: TimelineAction) => {
    const timeline = tlRef.current;

    if (!timeline) return;

    switch (action) {
      case "play":
        timeline.play();
        break;

      case "pause":
        timeline.pause();
        break;

      case "reverse":
        timeline.reverse();
        break;

      case "restart":
        timeline.restart();
        break;

      case "seekMiddle":
        timeline.seek("middle");
        break;

      case "playMiddle":
        timeline.play("middle");
        break;
    }
  };

  return (
    <div
      ref={containerRef}
      className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-6 shadow-sm w-full"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
            3. Timeline Synchronization
          </span>

          <p className="text-xs text-slate-500 mt-2">
            Experiment with GSAP timeline position parameters.
          </p>
        </div>

        <button
          onClick={() => handleAction("restart")}
          className="self-start sm:self-auto px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition-all"
        >
          Restart
        </button>
      </div>

      {/* Stage */}
      <div className="h-32 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-around px-4 sm:px-6 mb-4 overflow-hidden">
        <div className="step-1 w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-indigo-600 text-white text-xs font-mono flex items-center justify-center font-bold shadow">
          1
        </div>

        <div className="step-2 w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-slate-800 text-white text-xs font-mono flex items-center justify-center font-bold shadow">
          2
        </div>

        <div className="step-3 w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-emerald-600 text-white text-xs font-mono flex items-center justify-center font-bold shadow">
          3
        </div>
      </div>

      {/* Position Parameter */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-600 mb-2">
          Step 2 Position Parameter
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {(
            [
              "default",
              "+=0.5",
              "-=0.3",
              "<",
              ">",
              "<0.2",
            ] as const
          ).map((value) => (
            <button
              key={value}
              onClick={() => setPosition(value)}
              className={`px-3 py-2 rounded-lg border text-xs font-mono transition-all ${
                position === value
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {value === "default" ? "default" : `"${value}"`}
            </button>
          ))}
        </div>

        <p className="text-[11px] text-slate-400 mt-2">
          Current:{" "}
          <span className="font-mono text-slate-600">
            {position === "default"
              ? "default (>)"
              : `"${position}"`}
          </span>
        </p>
      </div>

      {/* Timeline Controls */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-600 mb-2">
          Timeline Controls
        </label>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
          <button
            onClick={() => handleAction("play")}
            className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-lg hover:bg-emerald-700 transition-all text-center"
          >
            Play
          </button>

          <button
            onClick={() => handleAction("pause")}
            className="px-3 py-1.5 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-all text-center"
          >
            Pause
          </button>

          <button
            onClick={() => handleAction("reverse")}
            className="px-3 py-1.5 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-all text-center"
          >
            Reverse
          </button>

          <button
            onClick={() => handleAction("restart")}
            className="px-3 py-1.5 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-all text-center"
          >
            Restart
          </button>
        </div>
      </div>

      {/* Label Controls */}
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-2">
          Timeline Label: <span className="font-mono">&quot;middle&quot;</span>
        </label>

        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => handleAction("seekMiddle")}
            className="flex-1 px-3 py-2 bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-semibold rounded-lg hover:bg-indigo-100 transition-all"
          >
            Seek Middle
          </button>

          <button
            onClick={() => handleAction("playMiddle")}
            className="flex-1 px-3 py-2 bg-violet-50 text-violet-700 border border-violet-100 text-xs font-semibold rounded-lg hover:bg-violet-100 transition-all"
          >
            Play From Middle
          </button>
        </div>
      </div>

      {/* Explanation */}
      <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-100">
        <p className="text-[11px] text-slate-500 leading-relaxed">
          <span className="font-semibold text-slate-700">
            Experiment:
          </span>{" "}
          Try each position parameter and observe when Step 2 begins
          relative to Step 1. Then use the label controls to understand
          how GSAP can jump to and play from a named timeline position.
        </p>
      </div>
    </div>
  );
}