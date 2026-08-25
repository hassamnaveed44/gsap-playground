"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { CoreTweensLab } from "@/app/experiments/CoreTweensLab";
import { StaggerLab } from "@/app/experiments/StaggerLab";
import { TimelineLab } from "@/app/experiments/TimelineLab";
import { EasingSpectrumLab } from "@/app/experiments/EasingSpectrumLab";
import { SvgMorphLab } from "@/app/experiments/SvgMorphLab";
import { TextRevealLab } from "@/app/experiments/TextRevealLab";
import { ImageHoverLab } from "@/app/experiments/ImageHoverLab";
import { ScrollTriggerLab } from "@/app/experiments/ScrollTriggerLab";
import { CustomCursorLab } from "@/app/experiments/CustomCursorLab";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const mainContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [showTheory, setShowTheory] = useState(false);

  useGSAP(
    () => {
      // 1. Global Reading/Scroll Progress Bar
      gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: mainContainerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3, // smooth catch-up
        },
      });

      // 2. Global Staggered Reveal for all Lab Cards on Scroll
      const cards = gsap.utils.toArray<HTMLElement>(".lab-card-wrapper");
      
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            y: 40,
            opacity: 0,
            scale: 0.98,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // 3. Hero Header Subtle Parallax
      gsap.to(".hero-header", {
        y: -20,
        opacity: 0.9,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-header",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: mainContainerRef }
  );

  return (
    <div ref={mainContainerRef} className="relative space-y-8 pb-32 max-w-full overflow-x-hidden">
      {/* Fixed Global Scrub Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-100 z-50">
        <div
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600 origin-left scale-x-0"
        />
      </div>

      {/* Hero Header with Interactive Theory Panel */}
      <div className="hero-header bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm transition-all space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                GSAP Internship Sandbox • 9 Core Modules
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              GSAP Interactive Laboratory
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Explore isolated parameters, sequencing timelines, easing curves, and UI interaction physics.
            </p>
          </div>

          <button
            onClick={() => setShowTheory(!showTheory)}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-semibold hover:bg-indigo-100 transition-all flex items-center gap-2"
          >
            <span>{showTheory ? "Hide Concepts" : "GSAP vs CSS vs Framer Motion"}</span>
            <span className="font-mono text-[10px] bg-indigo-200/60 px-1.5 py-0.5 rounded">
              {showTheory ? "▲" : "▼"}
            </span>
          </button>
        </div>

        {/* Collapsible Educational Cheat Sheet */}
        {showTheory && (
          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
              <span className="font-bold font-mono text-indigo-600 block">⚡ Why GSAP over CSS?</span>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                CSS Keyframes lack runtime pause/reverse control, label seeking, and dynamic stagger matrices. GSAP handles GPU hardware acceleration smoothly across SVG and DOM elements without layout thrashing.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
              <span className="font-bold font-mono text-violet-600 block">🎨 Why GSAP over Framer Motion?</span>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                Framer Motion is tied exclusively to React component rendering. GSAP is framework-agnostic, animating raw DOM, SVG paths, Three.js 3D models, Canvas 2D, and complex multi-step timelines.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
              <span className="font-bold font-mono text-emerald-600 block">🛠️ Target Selectors & Scope</span>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                Use <code className="text-emerald-700 font-semibold">useGSAP()</code> hook with ref scope to auto-cleanup active tweens on unmount, preventing memory leaks and orphaned animation frames.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Grid with Balanced Heights & Responsive Alignment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
        {/* Row 1: Core Tweens & Stagger */}
        <div className="lab-card-wrapper h-full flex flex-col">
          <CoreTweensLab />
        </div>

        <div className="lab-card-wrapper h-full flex flex-col">
          <StaggerLab />
        </div>

        {/* Row 2: Timeline Orchestration (Full Width) */}
        <div className="lab-card-wrapper lg:col-span-2 h-full flex flex-col">
          <TimelineLab />
        </div>

        {/* Row 3: Easing Spectrum & SVG Morph */}
        <div className="lab-card-wrapper h-full flex flex-col">
          <EasingSpectrumLab />
        </div>

        <div className="lab-card-wrapper h-full flex flex-col">
          <SvgMorphLab />
        </div>

        {/* Row 4: Text Reveal & UI Dynamics (Image Reveal / Button / 3D Card) */}
        <div className="lab-card-wrapper h-full flex flex-col">
          <TextRevealLab />
        </div>

        <div className="lab-card-wrapper h-full flex flex-col">
          <ImageHoverLab />
        </div>

        {/* Row 5: ScrollTrigger Scrub & Batching (Full Width) */}
        <div className="lab-card-wrapper lg:col-span-2 h-full flex flex-col">
          <ScrollTriggerLab />
        </div>

        {/* Row 6: Custom Cursor & Smooth Mouse Lag (Full Width) */}
        <div className="lab-card-wrapper lg:col-span-2 h-full flex flex-col">
          <CustomCursorLab />
        </div>
      </div>
    </div>
  );
}