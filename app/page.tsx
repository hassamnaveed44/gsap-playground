"use client";

import { CoreTweensLab } from "@/app/experiments/CoreTweensLab";
import { StaggerLab } from "@/app/experiments/StaggerLab";
import { TimelineLab } from "@/app/experiments/TimelineLab";

export default function Home() {
  return (
    <div className="space-y-6 sm:space-y-8 max-w-full overflow-hidden">
      <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 shadow-sm">
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          GSAP Playground Labs
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
          Isolated experiment sandboxes to explore interpolation, transforms, staggers, and timelines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <CoreTweensLab />
        <StaggerLab />
        <div className="lg:col-span-2">
          <TimelineLab />
        </div>
      </div>
    </div>
  );
}