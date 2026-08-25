"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function ImageHoverLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const magneticButtonRef = useRef<HTMLButtonElement>(null);
  const card3dRef = useRef<HTMLDivElement>(null);

  const [isRevealed, setIsRevealed] = useState(false);

  const { contextSafe } = useGSAP({ scope: containerRef });

  // 1. Image Reveal (Clip Path + Scale zoom)
  const triggerImageReveal = contextSafe(() => {
    gsap.killTweensOf([".reveal-curtain", ".reveal-img"]);

    if (!isRevealed) {
      // Reveal Animation
      gsap.timeline()
        .fromTo(
          ".reveal-curtain",
          { clipPath: "inset(0% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 100%)", duration: 0.8, ease: "power3.inOut" }
        )
        .fromTo(
          ".reveal-img",
          { scale: 1.35, opacity: 0.5 },
          { scale: 1, opacity: 1, duration: 1, ease: "power2.out" },
          "-=0.6"
        );
      setIsRevealed(true);
    } else {
      // Hide / Reset
      gsap.timeline()
        .to(".reveal-curtain", { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power3.inOut" })
        .to(".reveal-img", { scale: 1.35, opacity: 0.5, duration: 0.5 }, "-=0.4");
      setIsRevealed(false);
    }
  });

  // 2. Magnetic Button MouseMove & MouseLeave
  const handleButtonMouseMove = contextSafe((e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = magneticButtonRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.4,
      y: y * 0.4,
      rotation: x * 0.05,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });

    gsap.to(".btn-glow", {
      x: x * 0.6,
      y: y * 0.6,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  const handleButtonMouseLeave = contextSafe(() => {
    const btn = magneticButtonRef.current;
    if (!btn) return;

    gsap.to(btn, {
      x: 0,
      y: 0,
      rotation: 0,
      duration: 0.7,
      ease: "elastic.out(1.2, 0.4)",
      overwrite: "auto",
    });

    gsap.to(".btn-glow", {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  // 3. 3D Card Perspective Tilt
  const handleCardMouseMove = contextSafe((e: React.MouseEvent<HTMLDivElement>) => {
    const card = card3dRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = (-y / (rect.height / 2)) * 15;
    const rotY = (x / (rect.width / 2)) * 15;

    gsap.to(card, {
      rotateX: rotX,
      rotateY: rotY,
      scale: 1.03,
      transformPerspective: 800,
      transformOrigin: "center center",
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  const handleCardMouseLeave = contextSafe(() => {
    const card = card3dRef.current;
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.6,
      ease: "power3.out",
      overwrite: "auto",
    });
  });

  return (
    <div
      ref={containerRef}
      className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full w-full"
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-100 font-mono">
            UI Dynamics: Reveal & Hover
          </span>
          <span className="text-[11px] font-mono text-slate-400">Image, Button & 3D Card</span>
        </div>

        {/* Grid of Interactive UI Elements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Element 1: Image Reveal Box */}
          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">1. Image Reveal</span>
              <button
                onClick={triggerImageReveal}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-rose-600 hover:bg-rose-700 text-white transition-all shadow-sm"
              >
                {isRevealed ? "Hide Image" : "Reveal Image"}
              </button>
            </div>

            <div className="relative h-32 w-full rounded-lg overflow-hidden bg-slate-900 flex items-center justify-center">
              {/* Image background visual */}
              <div
                className="reveal-img absolute inset-0 bg-cover bg-center transition-transform"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80')",
                  opacity: 0.5,
                  transform: "scale(1.35)",
                }}
              />
              <span className="relative z-10 text-xs font-semibold text-white tracking-wider uppercase px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/20">
                Visual Canvas
              </span>
              {/* Reveal Curtain */}
              <div className="reveal-curtain absolute inset-0 bg-gradient-to-r from-rose-500 to-indigo-600 z-20 pointer-events-none" />
            </div>
          </div>

          {/* Element 2: Magnetic Button */}
          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex flex-col justify-between space-y-3 items-center text-center">
            <span className="text-xs font-semibold text-slate-700 self-start">2. Magnetic Button</span>

            <div className="relative py-4 flex items-center justify-center w-full">
              <button
                ref={magneticButtonRef}
                onMouseMove={handleButtonMouseMove}
                onMouseLeave={handleButtonMouseLeave}
                className="relative z-10 px-5 py-2.5 rounded-xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white text-xs font-bold shadow-lg flex items-center gap-2 cursor-pointer transition-shadow hover:shadow-indigo-500/20"
              >
                <span className="btn-glow inline-block w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                Magnetic Interaction
              </button>
            </div>

            <p className="text-[10px] text-slate-400">Move cursor over button for magnetic tracking</p>
          </div>
        </div>

        {/* Element 3: 3D Perspective Card */}
        <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">3. Interactive 3D Card Tilt</span>
            <span className="text-[10px] font-mono text-slate-400">rotateX / rotateY / transformPerspective</span>
          </div>

          <div
            ref={card3dRef}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            className="p-5 bg-gradient-to-br from-white to-slate-100 border border-slate-200 rounded-xl shadow-sm cursor-pointer transition-shadow hover:shadow-md flex items-center justify-between"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div>
              <p className="text-xs font-bold text-slate-900">Interactive Elevation Card</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Smooth GSAP spring physics on mouse move</p>
            </div>
            <div className="h-8 w-8 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-600 flex items-center justify-center text-xs font-bold font-mono">
              3D
            </div>
          </div>
        </div>
      </div>

      {/* Footer explanation */}
      <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100">
        <p className="text-[11px] text-slate-500 leading-relaxed">
          <span className="font-semibold text-slate-700 font-mono">GSAP Techniques:</span> Uses <code className="text-rose-600">clipPath</code> for curtain reveals, <code className="text-rose-600">elastic.out</code> for magnetic tracking physics, and 3D rotational perspective transforms.
        </p>
      </div>
    </div>
  );
}
