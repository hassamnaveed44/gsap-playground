"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type TweenMode = "to" | "from" | "fromTo" | "set";
type PositionMode = "x" | "xPercent";

export function CoreTweensLab() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Core tween controls
  const [mode, setMode] = useState<TweenMode>("to");
  const [positionMode, setPositionMode] = useState<PositionMode>("x");

  const [xOffset, setXOffset] = useState<number>(140);
  const [xPercent, setXPercent] = useState<number>(100);

  const [rotation, setRotation] = useState<number>(180);
  const [scale, setScale] = useState<number>(1.2);

  const [duration, setDuration] = useState<number>(0.8);
  const [ease, setEase] = useState<string>("power2.out");

  // New GSAP properties
  const [transformOrigin, setTransformOrigin] =
    useState<string>("50% 50%");

  const [repeat, setRepeat] = useState<number>(0);
  const [yoyo, setYoyo] = useState<boolean>(false);
  const [repeatDelay, setRepeatDelay] = useState<number>(0);

  const { contextSafe } = useGSAP({
    scope: containerRef,
  });

  const runExperiment = contextSafe(() => {
    // Kill previous animation
    gsap.killTweensOf(".target-box");

    // Reset baseline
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

    // Position property
    const positionProps =
      positionMode === "x"
        ? { x: xOffset }
        : { xPercent };

    // Shared animation properties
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
      className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between"
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 font-mono">
            gsap.{mode}()
          </span>

          <button
            onClick={runExperiment}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
          >
            Run {mode}()
          </button>
        </div>

        {/* Stage */}
        <div className="h-32 bg-slate-50 border border-slate-100 rounded-xl flex items-center px-10 mb-4 overflow-hidden">
          <div className="target-box w-12 h-12 rounded-xl bg-indigo-600 text-white font-medium text-xs flex items-center justify-center shadow-md">
            Box
          </div>
        </div>

        {/* Tween Method */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            Select Method
          </label>

          <div className="grid grid-cols-4 gap-1.5">
            {(["to", "from", "fromTo", "set"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`py-1.5 rounded-lg border text-xs font-mono font-medium transition-all ${
                  mode === m
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                .{m}()
              </button>
            ))}
          </div>
        </div>

        {/* Position Mode */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            Position Property
          </label>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setPositionMode("x")}
              className={`py-2 rounded-lg border text-xs font-mono ${
                positionMode === "x"
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-slate-600 border-slate-200"
              }`}
            >
              x (pixels)
            </button>

            <button
              onClick={() => setPositionMode("xPercent")}
              className={`py-2 rounded-lg border text-xs font-mono ${
                positionMode === "xPercent"
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-slate-600 border-slate-200"
              }`}
            >
              xPercent (%)
            </button>
          </div>
        </div>

        {/* Position Controls */}
        {positionMode === "x" ? (
          <div className="mb-4">
            <div className="flex justify-between text-slate-500 mb-1">
              <span>x: {xOffset}px</span>
            </div>

            <input
              type="range"
              min="0"
              max="250"
              value={xOffset}
              onChange={(e) => setXOffset(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
        ) : (
          <div className="mb-4">
            <div className="flex justify-between text-slate-500 mb-1">
              <span>xPercent: {xPercent}%</span>
            </div>

            <input
              type="range"
              min="-200"
              max="200"
              value={xPercent}
              onChange={(e) => setXPercent(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
        )}

        {/* Rotation + Scale */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <div className="flex justify-between text-slate-500 mb-1">
              <span>rotation: {rotation}°</span>
            </div>

            <input
              type="range"
              min="0"
              max="360"
              value={rotation}
              onChange={(e) => setRotation(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-500 mb-1">
              <span>scale: {scale}</span>
            </div>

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

        {/* Transform Origin */}
        <div className="mb-4">
          <label className="block text-slate-500 mb-1">
            Transform Origin
          </label>

          <select
            value={transformOrigin}
            onChange={(e) => setTransformOrigin(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-indigo-500"
          >
            <option value="50% 50%">Center</option>
            <option value="0% 0%">Top Left</option>
            <option value="100% 0%">Top Right</option>
            <option value="0% 100%">Bottom Left</option>
            <option value="100% 100%">Bottom Right</option>
          </select>
        </div>

        {/* Repeat Controls */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="block text-slate-500 mb-1">
              Repeat
            </label>

            <select
              value={repeat}
              onChange={(e) => setRepeat(Number(e.target.value))}
              className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
            >
              <option value={0}>0 — Once</option>
              <option value={1}>1 — Twice total</option>
              <option value={2}>2 — Three times total</option>
              <option value={-1}>-1 — Infinite</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-500 mb-1">
              Repeat Delay
            </label>

            <select
              value={repeatDelay}
              onChange={(e) =>
                setRepeatDelay(Number(e.target.value))
              }
              className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
            >
              <option value={0}>0s</option>
              <option value={0.25}>0.25s</option>
              <option value={0.5}>0.5s</option>
              <option value={1}>1s</option>
            </select>
          </div>
        </div>

        {/* Yoyo */}
        <label className="flex items-center gap-2 text-xs text-slate-600 mb-4 cursor-pointer">
          <input
            type="checkbox"
            checked={yoyo}
            onChange={(e) => setYoyo(e.target.checked)}
            className="accent-indigo-600"
          />

          <span>
            yoyo — reverse after each repeat
          </span>
        </label>

        {/* Duration */}
        <div className="mb-4">
          <div className="flex justify-between text-slate-500 mb-1">
            <span>duration: {duration}s</span>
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
        </div>

        {/* Ease */}
        <div>
          <label className="block text-slate-500 mb-1">
            Ease Function
          </label>

          <select
            value={ease}
            onChange={(e) => setEase(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-indigo-500"
          >
            <option value="none">none (linear)</option>
            <option value="power1.out">
              power1.out (smooth ease-out)
            </option>
            <option value="power2.inOut">
              power2.inOut (standard curve)
            </option>
            <option value="back.out(1.7)">
              back.out(1.7) (spring overshoot)
            </option>
            <option value="bounce.out">
              bounce.out (physical bounce)
            </option>
            <option value="elastic.out(1, 0.3)">
              elastic.out (rubber band)
            </option>
          </select>
        </div>
      </div>
    </div>
  );
}