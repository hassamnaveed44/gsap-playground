"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export function ScrollTriggerLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const [isScrub, setIsScrub] = useState<boolean>(true);

  useGSAP(
    () => {
      // 1. Scrub animation: Box moves linearly with scroll position
      gsap.fromTo(
        ".scroll-box",
        { x: 0, rotation: 0, scale: 0.8 },
        {
          x: 280,
          rotation: 360,
          scale: 1.2,
          ease: "none",
          scrollTrigger: {
            trigger: scrollTrackRef.current,
            scroller: scrollTrackRef.current, // Use inner overflow container as scroller
            start: "top top",
            end: "bottom bottom",
            scrub: isScrub ? 1 : false, // 1 adds smooth 1-second lag
          },
        }
      );

      // 2. Batch trigger cards
      gsap.utils.toArray<HTMLElement>(".scroll-card").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 40,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            scroller: scrollTrackRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: containerRef, dependencies: [isScrub] }
  );

  return (
    <div
      ref={containerRef}
      className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full w-full"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 font-mono">
          ScrollTrigger: Scrub & Batching
        </span>
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500 font-medium">Scrub mode:</label>
          <button
            onClick={() => setIsScrub(!isScrub)}
            className={`px-2.5 py-1 text-xs rounded-md font-mono font-medium border transition-all ${
              isScrub
                ? "bg-emerald-600 text-white border-emerald-600"
                : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {isScrub ? "scrub: 1 (smooth lag)" : "scrub: false (trigger once)"}
          </button>
        </div>
      </div>

      {/* Internal Scroll Arena */}
      <div
        ref={scrollTrackRef}
        className="h-64 overflow-y-auto border border-slate-200 rounded-xl p-4 space-y-24 bg-slate-50 relative"
      >
        {/* Sticky Tracking Header */}
        <div className="sticky top-0 bg-white/90 backdrop-blur-sm border border-slate-200 p-3 rounded-lg flex items-center justify-between z-10">
          <span className="text-xs font-mono text-slate-500">Scroll down inside this area ↓</span>
          <div className="scroll-box w-7 h-7 rounded-md bg-emerald-500 flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
            ●
          </div>
        </div>

        {/* Scroll Target Cards */}
        {[1, 2, 3].map((card) => (
          <div
            key={card}
            className="scroll-card p-5 bg-white border border-slate-200/80 rounded-xl shadow-sm text-center"
          >
            <p className="text-xs font-bold text-slate-800">Triggered Milestone #{card}</p>
            <p className="text-[11px] text-slate-400 mt-1 font-mono">
              toggleActions: &quot;play none none reverse&quot;
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}