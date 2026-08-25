"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type TweenMode = "to" | "from" | "fromTo" | "set";
type PositionMode = "x" | "xPercent";

export function CoreTweensLab() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<TweenMode>("to");
  const [positionMode, setPositionMode] = useState<PositionMode>("x");

  const [xOffset, setXOffset] = useState<number>(140);
  const [xPercent, setXPercent] = useState<number>(100);

  const [rotation, setRotation] = useState<number>(180);
  const [scale, setScale] = useState<number>(1.2);

  const [duration, setDuration] = useState<number>(0.8);
  const [ease, setEase] = useState<string>("power2.out");

  const [transformOrigin, setTransformOrigin] = useState<string>("50% 50%");

  const [repeat, setRepeat] = useState<number>(0);
  const [yoyo, setYoyo] = useState<boolean>(false);
  const [repeatDelay, setRepeatDelay] = useState<number>(0);

  const { contextSafe } = useGSAP({
    scope: containerRef,
  });

  const runExperiment = contextSafe(() => {
    gsap.killTweensOf(".target-box");

    gsap.set(".target-box", {
      x: 0,
      xPercent: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      opacity: 1,
      backgroundColor: "#4F46E5",
      borderRadius: "12px",
      transformOrigin: "50% 50%",
    });

    const positionProps =
      positionMode === "x" ? { x: xOffset } : { xPercent };

    const animationProps = {
      rotation,
      scale,
      duration,
      ease,
      transformOrigin,
      repeat,
      yoyo,
      repeatDelay,
    };

    switch (mode) {
      case "to":
        gsap.to(".target-box", {
          ...positionProps,
          ...animationProps,
          backgroundColor: "#812EFB",
        });
        break;

      case "from":
        gsap.from(".target-box", {
          ...positionProps,
          ...animationProps,
          opacity: 0,
        });
        break;

      case "fromTo":
        gsap.fromTo(
          ".target-box",
          {
            x: positionMode === "x" ? -40 : 0,
            xPercent: positionMode === "xPercent" ? -100 : 0,
            scale: 0.5,
            opacity: 0.2,
            rotation: -90,
            backgroundColor: "#94A3B8",
            transformOrigin,
          },
          {
            ...positionProps,
            ...animationProps,
            opacity: 1,
            backgroundColor: "#4F46E5",
          }
        );
        break;

      case "set":
        gsap.set(".target-box", {
          ...positionProps,
          rotation,
          scale,
          transformOrigin,
          backgroundColor: "#10B981",
        });
        break;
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
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 font-mono">
            1. gsap.{mode}() Core Engine
          </span>

          <button
            onClick={runExperiment}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
          >
            Run .{mode}()
          </button>
        </div>

        {/* Stage */}
        <div className="h-28 bg-slate-50 border border-slate-100 rounded-xl flex items-center px-6 sm:px-10 overflow-hidden">
          <div className="target-box w-11 h-11 rounded-xl bg-indigo-600 text-white font-medium text-xs flex items-center justify-center shadow-md">
            Box
          </div>
        </div>

        {/* Method Picker */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            Tween Method
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {(["to", "from", "fromTo", "set"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`py-1.5 rounded-lg border text-xs font-mono font-medium transition-all ${
                  mode === m
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                .{m}()
              </button>
            ))}
          </div>
        </div>

        {/* Grid Controls Group A */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Position Mode & Range */}
          <div className="p-3 bg-slate-50/70 border border-slate-100 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold text-slate-700">Position Property</label>
              <span className="text-[10px] font-mono text-indigo-600">
                {positionMode === "x" ? `${xOffset}px` : `${xPercent}%`}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => setPositionMode("x")}
                className={`py-1 rounded text-[11px] font-mono ${
                  positionMode === "x"
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-slate-600 border border-slate-200"
                }`}
              >
                x (px)
              </button>
              <button
                onClick={() => setPositionMode("xPercent")}
                className={`py-1 rounded text-[11px] font-mono ${
                  positionMode === "xPercent"
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-slate-600 border border-slate-200"
                }`}
              >
                xPercent (%)
              </button>
            </div>

            <input
              type="range"
              min={positionMode === "x" ? "0" : "-200"}
              max={positionMode === "x" ? "220" : "200"}
              value={positionMode === "x" ? xOffset : xPercent}
              onChange={(e) =>
                positionMode === "x"
                  ? setXOffset(Number(e.target.value))
                  : setXPercent(Number(e.target.value))
              }
              className="w-full accent-indigo-600"
            />
          </div>

          {/* Duration & Ease */}
          <div className="p-3 bg-slate-50/70 border border-slate-100 rounded-xl space-y-2">
            <div className="flex justify-between text-[11px] font-semibold text-slate-700">
              <span>Duration & Ease</span>
              <span className="font-mono text-indigo-600">{duration}s</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="3"
              step="0.1"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <select
              value={ease}
              onChange={(e) => setEase(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-md px-2 py-1 text-[11px] text-slate-800 outline-none"
            >
              <option value="none">none (linear)</option>
              <option value="power1.out">power1.out (smooth)</option>
              <option value="power2.inOut">power2.inOut (standard)</option>
              <option value="back.out(1.7)">back.out (spring)</option>
              <option value="bounce.out">bounce.out (bounce)</option>
              <option value="elastic.out(1, 0.3)">elastic.out (rubber)</option>
            </select>
          </div>
        </div>

        {/* Grid Controls Group B */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Rotation & Scale */}
          <div className="p-3 bg-slate-50/70 border border-slate-100 rounded-xl space-y-2">
            <div className="flex justify-between text-[11px] font-semibold text-slate-700">
              <span>Rotation: {rotation}°</span>
              <span>Scale: {scale}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="range"
                min="0"
                max="360"
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>

          {/* Transform Origin & Loop */}
          <div className="p-3 bg-slate-50/70 border border-slate-100 rounded-xl space-y-2">
            <div className="flex justify-between text-[11px] font-semibold text-slate-700">
              <span>Origin & Repeat</span>
              <label className="flex items-center gap-1 cursor-pointer font-mono text-[10px] text-slate-500">
                <input
                  type="checkbox"
                  checked={yoyo}
                  onChange={(e) => setYoyo(e.target.checked)}
                  className="accent-indigo-600"
                />
                yoyo
              </label>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <select
                value={transformOrigin}
                onChange={(e) => setTransformOrigin(e.target.value)}
                className="bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px]"
              >
                <option value="50% 50%">Center</option>
                <option value="0% 0%">Top Left</option>
                <option value="100% 0%">Top Right</option>
                <option value="0% 100%">Bottom Left</option>
                <option value="100% 100%">Bottom Right</option>
              </select>

              <select
                value={repeat}
                onChange={(e) => setRepeat(Number(e.target.value))}
                className="bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px]"
              >
                <option value={0}>0 — Once</option>
                <option value={1}>1 — Repeat 1</option>
                <option value={2}>2 — Repeat 2</option>
                <option value={-1}>-1 — Infinite</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info Box */}
      <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100">
        <p className="text-[11px] text-slate-500 leading-relaxed">
          <span className="font-semibold text-slate-700 font-mono">GSAP Property Key:</span> <code className="text-indigo-600">x</code> handles hardware GPU transforms; <code className="text-indigo-600">xPercent</code> targets percentage offset.
        </p>
      </div>
    </div>
  );
}