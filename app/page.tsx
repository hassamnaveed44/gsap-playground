"use client";

import { CoreTweensLab } from "@/app/experiments/CoreTweensLab";
import { StaggerLab } from "@/app/experiments/StaggerLab";
import { TimelineLab } from "@/app/experiments/TimelineLab";
import { EasingSpectrumLab } from "@/app/experiments/EasingSpectrumLab";
import { SvgMorphLab } from "@/app/experiments/SvgMorphLab";
import { CustomCursorLab } from "@/app/experiments/CustomCursorLab";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          GSAP Playground Labs
        </h1>
        <p className="text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
          Advanced modules: SVG manipulation, cursor physics, and the Power easing scale.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CoreTweensLab />
        <StaggerLab />
        <div className="lg:col-span-2">
          <TimelineLab />
        </div>
        <EasingSpectrumLab />
        <SvgMorphLab />
        <div className="lg:col-span-2">
          <CustomCursorLab />
        </div>
      </div>
    </div>
  );
}