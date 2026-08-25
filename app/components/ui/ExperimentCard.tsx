"use client";

import React from "react";

interface ExperimentCardProps {
  title: string;
  tag: string;
  description: string;
  children: React.ReactNode;
  onReset?: () => void;
}

export function ExperimentCard({
  title,
  tag,
  description,
  children,
  onReset,
}: ExperimentCardProps) {
  return (
    <div className="group rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-zinc-900">{title}</h2>
            <span className="font-mono text-[11px] font-medium px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 border border-zinc-200">
              {tag}
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-1">{description}</p>
        </div>

        {onReset && (
          <button
            onClick={onReset}
            className="text-xs font-medium px-2.5 py-1 rounded-md border border-zinc-200 hover:bg-zinc-50 active:scale-95 transition-all text-zinc-700"
          >
            Replay
          </button>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-zinc-100 flex flex-col items-center justify-center min-h-[140px] bg-zinc-50/50 rounded-lg p-4">
        {children}
      </div>
    </div>
  );
}