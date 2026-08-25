"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type Origin = "center" | "topLeft" | "bottomRight";
type ColorMode = "blue" | "purple" | "green";

export function SvgMorphLab() {
  const containerRef = useRef<HTMLDivElement>(null);

  // -----------------------------
  // Experiment Controls
  // -----------------------------

  const [dashArray, setDashArray] = useState(300);
  const [dashOffset, setDashOffset] = useState(300);

  const [origin, setOrigin] = useState<Origin>("center");

  const [colorMode, setColorMode] =
    useState<ColorMode>("blue");

  const [rotation, setRotation] = useState(180);

  const { contextSafe } = useGSAP({
    scope: containerRef,
  });

  // -----------------------------
  // Color presets
  // -----------------------------

  const getColors = () => {
    switch (colorMode) {
      case "purple":
        return {
          stroke: "#9333EA",
          fill: "#C084FC",
        };

      case "green":
        return {
          stroke: "#059669",
          fill: "#34D399",
        };

      default:
        return {
          stroke: "#0284C7",
          fill: "#38BDF8",
        };
    }
  };

  // -----------------------------
  // Transform origin
  // -----------------------------

  const getTransformOrigin = () => {
    switch (origin) {
      case "topLeft":
        return "0% 0%";

      case "bottomRight":
        return "100% 100%";

      default:
        return "50% 50%";
    }
  };

  // -----------------------------
  // Run Experiment
  // -----------------------------

  const runExperiment = contextSafe(() => {
    const colors = getColors();

    // Stop previous animations
    gsap.killTweensOf([
      ".svg-draw-path",
      ".svg-center-shape",
    ]);

    // Reset SVG
    gsap.set(".svg-draw-path", {
      strokeDasharray: dashArray,
      strokeDashoffset: dashOffset,
      opacity: 0,
      stroke: colors.stroke,
    });

    gsap.set(".svg-center-shape", {
      scale: 0,
      rotation: -rotation,
      transformOrigin: getTransformOrigin(),
      fill: colors.fill,
    });

    // ---------------------------------
    // 1. PATH DRAWING
    // ---------------------------------

    gsap.to(".svg-draw-path", {
      strokeDashoffset: 0,
      opacity: 1,
      duration: 1.6,
      ease: "power2.inOut",
    });

    // ---------------------------------
    // 2. SVG TRANSFORM
    // ---------------------------------

    gsap.to(".svg-center-shape", {
      scale: 1,
      rotation: 0,
      duration: 0.8,
      delay: 0.8,
      ease: "back.out(2)",
    });

    // ---------------------------------
    // 3. STROKE COLOR
    // ---------------------------------

    gsap.to(".svg-draw-path", {
      stroke: "#F59E0B",
      duration: 1,
      delay: 1.2,
      ease: "power2.inOut",
    });

    // ---------------------------------
    // 4. FILL COLOR
    // ---------------------------------

    gsap.to(".svg-center-shape", {
      fill: "#FBBF24",
      duration: 1,
      delay: 1.2,
      ease: "power2.inOut",
    });
  });

  // -----------------------------
  // Reset
  // -----------------------------

  const resetExperiment = contextSafe(() => {
    gsap.killTweensOf([
      ".svg-draw-path",
      ".svg-center-shape",
    ]);

    const colors = getColors();

    gsap.set(".svg-draw-path", {
      strokeDasharray: dashArray,
      strokeDashoffset: dashOffset,
      opacity: 0,
      stroke: colors.stroke,
    });

    gsap.set(".svg-center-shape", {
      scale: 0,
      rotation: -rotation,
      transformOrigin: getTransformOrigin(),
      fill: colors.fill,
    });
  });

  return (
    <div
      ref={containerRef}
      className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm"
    >
      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-bold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100 font-mono">
            4. SVG Animation Lab
          </span>

          <p className="text-xs text-slate-500 mt-2">
            Experiment with SVG drawing, transforms and colors.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={resetExperiment}
            className="px-3 py-1.5 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-all"
          >
            Reset
          </button>

          <button
            onClick={runExperiment}
            className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 active:scale-95 text-white text-xs font-semibold rounded-lg transition-all"
          >
            Run SVG
          </button>
        </div>
      </div>

      {/* ================================= */}
      {/* SVG STAGE */}
      {/* ================================= */}

      <div className="h-52 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center p-4 mb-5">
        <svg
          width="150"
          height="150"
          viewBox="0 0 100 100"
          className="overflow-visible"
        >
          {/* Outer Path */}
          <path
            d="M 50,5 L 90,25 L 90,75 L 50,95 L 10,75 L 10,25 Z"
            fill="none"
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="svg-draw-path"
          />

          {/* Center Triangle */}
          <polygon
            points="50,25 70,65 30,65"
            fill="#38BDF8"
            className="svg-center-shape"
          />
        </svg>
      </div>

      {/* ================================= */}
      {/* DASH ARRAY */}
      {/* ================================= */}

      <div className="mb-4">
        <div className="flex justify-between mb-1.5">
          <label className="text-xs font-semibold text-slate-600">
            strokeDasharray
          </label>

          <span className="text-xs font-mono text-sky-600">
            {dashArray}
          </span>
        </div>

        <input
          type="range"
          min="20"
          max="500"
          value={dashArray}
          onChange={(e) =>
            setDashArray(Number(e.target.value))
          }
          className="w-full accent-sky-600"
        />

        <p className="text-[11px] text-slate-400 mt-1">
          Controls the dash / visible path pattern.
        </p>
      </div>

      {/* ================================= */}
      {/* DASH OFFSET */}
      {/* ================================= */}

      <div className="mb-4">
        <div className="flex justify-between mb-1.5">
          <label className="text-xs font-semibold text-slate-600">
            strokeDashoffset
          </label>

          <span className="text-xs font-mono text-sky-600">
            {dashOffset}
          </span>
        </div>

        <input
          type="range"
          min="-300"
          max="500"
          value={dashOffset}
          onChange={(e) =>
            setDashOffset(Number(e.target.value))
          }
          className="w-full accent-sky-600"
        />

        <p className="text-[11px] text-slate-400 mt-1">
          Controls where the dash pattern starts.
        </p>
      </div>

      {/* ================================= */}
      {/* ROTATION */}
      {/* ================================= */}

      <div className="mb-4">
        <div className="flex justify-between mb-1.5">
          <label className="text-xs font-semibold text-slate-600">
            Rotation
          </label>

          <span className="text-xs font-mono text-sky-600">
            {rotation}°
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="360"
          value={rotation}
          onChange={(e) =>
            setRotation(Number(e.target.value))
          }
          className="w-full accent-sky-600"
        />
      </div>

      {/* ================================= */}
      {/* TRANSFORM ORIGIN */}
      {/* ================================= */}

      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-600 mb-2">
          transformOrigin
        </label>

        <div className="grid grid-cols-3 gap-2">
          {(
            ["center", "topLeft", "bottomRight"] as const
          ).map((value) => (
            <button
              key={value}
              onClick={() => setOrigin(value)}
              className={`py-2 rounded-lg border text-xs font-mono transition-all ${
                origin === value
                  ? "bg-sky-600 text-white border-sky-600"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {value === "center"
                ? "50% 50%"
                : value === "topLeft"
                ? "0% 0%"
                : "100% 100%"}
            </button>
          ))}
        </div>

        <p className="text-[11px] text-slate-400 mt-1">
          Controls the pivot point of SVG rotation/scaling.
        </p>
      </div>

      {/* ================================= */}
      {/* COLORS */}
      {/* ================================= */}

      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-600 mb-2">
          SVG Base Colors
        </label>

        <div className="grid grid-cols-3 gap-2">
          {(
            ["blue", "purple", "green"] as const
          ).map((value) => (
            <button
              key={value}
              onClick={() => setColorMode(value)}
              className={`py-2 rounded-lg border text-xs font-mono capitalize transition-all ${
                colorMode === value
                  ? "bg-sky-600 text-white border-sky-600"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      {/* ================================= */}
      {/* CODE CONCEPTS */}
      {/* ================================= */}

      <div className="grid grid-cols-2 gap-2">
        <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
          <p className="font-mono text-[11px] text-sky-600">
            strokeDasharray
          </p>

          <p className="text-[11px] text-slate-500 mt-1">
            Defines the dash pattern of the SVG path.
          </p>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
          <p className="font-mono text-[11px] text-sky-600">
            strokeDashoffset
          </p>

          <p className="text-[11px] text-slate-500 mt-1">
            Moves the dash pattern along the path.
          </p>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
          <p className="font-mono text-[11px] text-sky-600">
            transformOrigin
          </p>

          <p className="text-[11px] text-slate-500 mt-1">
            Controls the rotation and scale pivot.
          </p>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
          <p className="font-mono text-[11px] text-sky-600">
            fill / stroke
          </p>

          <p className="text-[11px] text-slate-500 mt-1">
            GSAP interpolates SVG colors smoothly.
          </p>
        </div>
      </div>
    </div>
  );
}