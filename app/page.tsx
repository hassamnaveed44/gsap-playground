"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ExperimentCard } from "@/app/components/ui/ExperimentCard";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Scoped GSAP context
  const { contextSafe } = useGSAP({ scope: containerRef });

  // Use scoped class selectors directly inside contextSafe
  const runBasicTween = contextSafe(() => {
    gsap.fromTo(
      ".core-box",
      { x: 0, rotation: 0, borderRadius: "8px" },
      {
        x: 160,
        rotation: 360,
        borderRadius: "50%",
        duration: 1.2,
        ease: "power2.inOut",
        yoyo: true,
        repeat: 1,
      }
    );
  });

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Header section */}
      <div className="border-b border-zinc-200 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
          Fundamentals Playground
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Isolated experimentation arena for tweens, staggers, controls, and timelines.
        </p>
      </div>

      {/* Grid of Experiment Units */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Experiment 1: Core Tween */}
        <ExperimentCard
          title="1. gsap.to() & gsap.fromTo()"
          tag="Core Engine"
          description="Basic property transforms (x, rotation, borderRadius) with easing."
          onReset={runBasicTween}
        >
          <div className="w-full flex items-center justify-start pl-4">
            <div
              className="core-box h-14 w-14 rounded-lg bg-zinc-900 text-white text-xs font-mono font-medium flex items-center justify-center shadow-sm cursor-pointer select-none"
              onClick={runBasicTween}
            >
              Box
            </div>
          </div>
        </ExperimentCard>

        {/* Placeholder slot for your next experiments */}
        <ExperimentCard
          title="2. Staggered Elements"
          tag="gsap.from()"
          description="Batch multi-element animations with directional stagger offsets."
        >
          <p className="text-xs font-mono text-zinc-400">
            Ready for your experiment component...
          </p>
        </ExperimentCard>
      </div>
    </div>
  );
}