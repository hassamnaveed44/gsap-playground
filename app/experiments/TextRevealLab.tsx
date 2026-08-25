"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type AnimationStyle = "slideUp" | "charFade" | "skew";

type SkewDirection = "none" | "x" | "y";

export function TextRevealLab() {
  const containerRef = useRef<HTMLDivElement>(null);

  // --------------------------------
  // Animation Controls
  // --------------------------------

  const [animationStyle, setAnimationStyle] =
    useState<AnimationStyle>("slideUp");

  const [skewDirection, setSkewDirection] =
    useState<SkewDirection>("y");

  const [skewAmount, setSkewAmount] = useState(7);

  const [blurAmount, setBlurAmount] = useState(4);

  const [yPercent, setYPercent] = useState(120);

  const [staggerAmount, setStaggerAmount] = useState(0.08);

  const phrase =
    "Crafting fluid digital experiences with GSAP";

  const words = phrase.split(" ");

  const { contextSafe } = useGSAP({
    scope: containerRef,
  });

  // --------------------------------
  // Run Animation
  // --------------------------------

  const runTextAnimation = contextSafe(() => {
    // Kill existing animations
    gsap.killTweensOf(".text-unit");

    // Reset everything first
    gsap.set(".text-unit", {
      yPercent: 0,
      xPercent: 0,
      skewY: 0,
      skewX: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
    });

    // --------------------------------
    // SLIDE UP
    // --------------------------------

    if (animationStyle === "slideUp") {
      gsap.fromTo(
        ".text-unit",
        {
          yPercent: yPercent,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: staggerAmount,
        }
      );
    }

    // --------------------------------
    // CHARACTER / WORD FADE
    // --------------------------------

    else if (animationStyle === "charFade") {
      gsap.fromTo(
        ".text-unit",
        {
          opacity: 0,
          scale: 0.7,
          filter: `blur(${blurAmount}px)`,
        },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.6,
          ease: "power2.out",
          stagger: staggerAmount,
        }
      );
    }

    // --------------------------------
    // SKEW / KINETIC
    // --------------------------------

    else if (animationStyle === "skew") {
      const skewValues = {
        skewX:
          skewDirection === "x"
            ? skewAmount
            : 0,

        skewY:
          skewDirection === "y"
            ? skewAmount
            : 0,
      };

      gsap.fromTo(
        ".text-unit",
        {
          yPercent: yPercent,
          skewX: skewValues.skewX,
          skewY: skewValues.skewY,
          opacity: 0,
        },
        {
          yPercent: 0,
          skewX: 0,
          skewY: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power4.out",
          stagger: staggerAmount,
        }
      );
    }
  });

  // --------------------------------
  // Reset Animation
  // --------------------------------

  const resetText = contextSafe(() => {
    gsap.killTweensOf(".text-unit");

    gsap.set(".text-unit", {
      yPercent: 0,
      xPercent: 0,
      skewX: 0,
      skewY: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
    });
  });

  return (
    <div
      ref={containerRef}
      className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full w-full"
    >
      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 font-mono">
            Text Stagger & Masking
          </span>

          <p className="text-xs text-slate-500 mt-2">
            Experiment with masks, skew and blur.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={resetText}
            className="px-3 py-1.5 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-all"
          >
            Reset
          </button>

          <button
            onClick={runTextAnimation}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
          >
            Replay
          </button>
        </div>
      </div>

      {/* ================================= */}
      {/* TEXT STAGE */}
      {/* ================================= */}

      <div className="h-36 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center px-6 mb-5">
        <div className="flex flex-wrap gap-x-2 gap-y-1 justify-center">
          {words.map((word, idx) => (
            /*
             * MASK WRAPPER
             *
             * overflow-hidden creates an invisible boundary.
             *
             * The text can move outside this box,
             * but the user won't see it until it enters.
             */
            <div
              key={idx}
              className="overflow-hidden py-0.5"
            >
              <span className="text-unit inline-block text-lg md:text-xl font-bold tracking-tight text-slate-900">
                {word}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ================================= */}
      {/* ANIMATION STYLE */}
      {/* ================================= */}

      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-600 mb-2">
          Animation Style
        </label>

        <div className="grid grid-cols-3 gap-2">
          {(
            ["slideUp", "charFade", "skew"] as const
          ).map((style) => (
            <button
              key={style}
              onClick={() => setAnimationStyle(style)}
              className={`py-2 rounded-lg border text-xs font-mono capitalize transition-all ${
                animationStyle === style
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* ================================= */}
      {/* Y PERCENT */}
      {/* ================================= */}

      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <label className="text-xs font-semibold text-slate-600">
            yPercent
          </label>

          <span className="text-xs font-mono text-indigo-600">
            {yPercent}%
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="200"
          value={yPercent}
          onChange={(e) =>
            setYPercent(Number(e.target.value))
          }
          className="w-full accent-indigo-600"
        />

        <p className="text-[11px] text-slate-400 mt-1">
          Controls how far the text starts below its own height.
        </p>
      </div>

      {/* ================================= */}
      {/* SKEW DIRECTION */}
      {/* ================================= */}

      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-600 mb-2">
          Skew Direction
        </label>

        <div className="grid grid-cols-3 gap-2">
          {(["none", "x", "y"] as const).map(
            (direction) => (
              <button
                key={direction}
                onClick={() =>
                  setSkewDirection(direction)
                }
                className={`py-2 rounded-lg border text-xs font-mono transition-all ${
                  skewDirection === direction
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {direction === "none"
                  ? "None"
                  : `skew${direction.toUpperCase()}`}
              </button>
            )
          )}
        </div>
      </div>

      {/* ================================= */}
      {/* SKEW AMOUNT */}
      {/* ================================= */}

      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <label className="text-xs font-semibold text-slate-600">
            Skew Amount
          </label>

          <span className="text-xs font-mono text-indigo-600">
            {skewAmount}°
          </span>
        </div>

        <input
          type="range"
          min="-30"
          max="30"
          value={skewAmount}
          onChange={(e) =>
            setSkewAmount(Number(e.target.value))
          }
          className="w-full accent-indigo-600"
        />

        <p className="text-[11px] text-slate-400 mt-1">
          Try small values such as 5°–10° for kinetic typography.
        </p>
      </div>

      {/* ================================= */}
      {/* BLUR */}
      {/* ================================= */}

      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <label className="text-xs font-semibold text-slate-600">
            Blur
          </label>

          <span className="text-xs font-mono text-indigo-600">
            {blurAmount}px
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="15"
          value={blurAmount}
          onChange={(e) =>
            setBlurAmount(Number(e.target.value))
          }
          className="w-full accent-indigo-600"
        />

        <p className="text-[11px] text-slate-400 mt-1">
          Controls the starting blur for focus-in animations.
        </p>
      </div>

      {/* ================================= */}
      {/* STAGGER */}
      {/* ================================= */}

      <div className="mb-5">
        <div className="flex justify-between mb-1">
          <label className="text-xs font-semibold text-slate-600">
            Stagger
          </label>

          <span className="text-xs font-mono text-indigo-600">
            {staggerAmount.toFixed(2)}s
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="0.3"
          step="0.01"
          value={staggerAmount}
          onChange={(e) =>
            setStaggerAmount(Number(e.target.value))
          }
          className="w-full accent-indigo-600"
        />
      </div>

      {/* ================================= */}
      {/* CONCEPTS */}
      {/* ================================= */}

      <div className="grid grid-cols-2 gap-2">
        <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
          <p className="font-mono text-[11px] text-indigo-600">
            overflow-hidden
          </p>

          <p className="text-[11px] text-slate-500 mt-1">
            Creates a mask so text can enter from outside
            the visible area.
          </p>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
          <p className="font-mono text-[11px] text-indigo-600">
            skewY / skewX
          </p>

          <p className="text-[11px] text-slate-500 mt-1">
            Adds directional movement and kinetic energy.
          </p>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
          <p className="font-mono text-[11px] text-indigo-600">
            filter: blur()
          </p>

          <p className="text-[11px] text-slate-500 mt-1">
            Creates a smooth focus-in effect.
          </p>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
          <p className="font-mono text-[11px] text-indigo-600">
            stagger
          </p>

          <p className="text-[11px] text-slate-500 mt-1">
            Controls the delay between each word.
          </p>
        </div>
      </div>
    </div>
  );
}