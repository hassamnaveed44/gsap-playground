"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function TextRevealLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [animationStyle, setAnimationStyle] = useState<"slideUp" | "charFade" | "skew">("slideUp");

  const phrase = "Crafting fluid digital experiences with GSAP";
  const words = phrase.split(" ");

  const { contextSafe } = useGSAP({ scope: containerRef });

  const runTextAnimation = contextSafe(() => {
    gsap.killTweensOf(".text-unit");

    if (animationStyle === "slideUp") {
      gsap.fromTo(
        ".text-unit",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
        }
      );
    } else if (animationStyle === "charFade") {
      gsap.fromTo(
        ".text-unit",
        { opacity: 0, scale: 0.7, filter: "blur(4px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.06,
        }
      );
    } else if (animationStyle === "skew") {
      gsap.fromTo(
        ".text-unit",
        { yPercent: 100, skewY: 10, opacity: 0 },
        {
          yPercent: 0,
          skewY: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.05,
        }
      );
    }
  });

  return (
    <div
      ref={containerRef}
      className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 font-mono">
          Text Stagger & Masking
        </span>
        <button
          onClick={runTextAnimation}
          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
        >
          Replay Text
        </button>
      </div>

      {/* Stage: Masked Container */}
      <div className="h-32 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center px-6 mb-4">
        <div className="flex flex-wrap gap-x-2 gap-y-1 justify-center">
          {words.map((word, idx) => (
            <div key={idx} className="overflow-hidden py-0.5">
              <span className="text-unit inline-block text-lg md:text-xl font-bold tracking-tight text-slate-900">
                {word}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Style Switcher */}
      <div className="flex gap-2">
        {(["slideUp", "charFade", "skew"] as const).map((style) => (
          <button
            key={style}
            onClick={() => setAnimationStyle(style)}
            className={`flex-1 py-1.5 rounded-lg border text-xs font-mono capitalize transition-all ${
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
  );
}