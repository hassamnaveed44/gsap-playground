"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { CoreTweensLab } from "@/app/experiments/CoreTweensLab";
import { StaggerLab } from "@/app/experiments/StaggerLab";
import { TimelineLab } from "@/app/experiments/TimelineLab";
import { EasingSpectrumLab } from "@/app/experiments/EasingSpectrumLab";
import { SvgMorphLab } from "@/app/experiments/SvgMorphLab";
import { CustomCursorLab } from "@/app/experiments/CustomCursorLab";
import { TextRevealLab } from "@/app/experiments/TextRevealLab";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const mainContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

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
            y: 50,
            opacity: 0,
            scale: 0.97,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%", // Triggers when top of card hits 85% of viewport
              end: "top 50%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // 3. Hero Header Subtle Parallax
      gsap.to(".hero-header", {
        y: -30,
        opacity: 0.85,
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
    <div ref={mainContainerRef} className="relative space-y-12 pb-36">
      {/* Fixed Global Scrub Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-100 z-50">
        <div
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600 origin-left scale-x-0"
        />
      </div>

      {/* Hero Header with Scroll Parallax */}
      <div className="hero-header bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm transition-all">
        <div className="flex items-center gap-2 mb-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
            Full-Page Scroll Engine Active
          </span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          GSAP Interactive Laboratory
        </h1>
        <p className="text-sm text-slate-500 mt-2 max-w-2xl leading-relaxed">
          Scroll down to explore isolated sandboxes. Every card triggers dynamically via ScrollTrigger as it enters the viewport.
        </p>
      </div>

      {/* Grid with Global Scroll Observers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="lab-card-wrapper">
          <CoreTweensLab />
        </div>

        <div className="lab-card-wrapper">
          <StaggerLab />
        </div>

        <div className="lab-card-wrapper lg:col-span-2">
          <TimelineLab />
        </div>

        <div className="lab-card-wrapper">
          <EasingSpectrumLab />
        </div>

        <div className="lab-card-wrapper">
          <SvgMorphLab />
        </div>

        <div className="lab-card-wrapper lg:col-span-2">
          <TextRevealLab />
        </div>

        <div className="lab-card-wrapper lg:col-span-2">
          <CustomCursorLab />
        </div>
      </div>
    </div>
  );
}