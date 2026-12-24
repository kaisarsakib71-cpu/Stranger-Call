"use client";

import React from "react";
import { StrangerLogo } from "@/components/Sidebar";

interface LoungeBackdropProps {
  mode: "lounge" | "duo";
  isSpeaking?: boolean;
}

export function LoungeBackdrop({ mode, isSpeaking = true }: LoungeBackdropProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Base twilight gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#231942] via-[#34265c] to-[#4c326e]" />

      {/* Warm wooden floor perspective */}
      <div
        className="absolute inset-x-0 bottom-0 h-[62%] opacity-90"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, #8b5a44 0%, #68413a 42%, #3a243b 85%, #241734 100%)",
        }}
      />

      {/* Neon purple/pink under-glow along upper platform */}
      <div
        className="absolute left-[14%] right-[4%] top-[36%] h-1.5 rounded-full opacity-80 blur-[2px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(167,139,250,0.2) 0%, rgba(244,114,182,0.85) 45%, rgba(129,140,248,0.6) 100%)",
        }}
      />

      {/* Top-left Big Screen TV */}
      <div className="hidden sm:flex absolute left-[6%] top-[10%] w-[26%] max-w-[330px] aspect-[16/10] -skew-y-3 rounded-2xl bg-slate-950 p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.55)] ring-1 ring-indigo-300/25">
        <div
          className="w-full h-full rounded-xl flex flex-col items-center justify-center relative overflow-hidden"
          style={{
            background:
              mode === "lounge"
                ? "linear-gradient(135deg, #a5b4fc 0%, #f5d0fe 52%, #fde68a 100%)"
                : "linear-gradient(135deg, #a78bfa 0%, #f472b6 55%, #fbbf24 100%)",
          }}
        >
          {mode === "lounge" ? (
            <div className="flex flex-col items-center justify-center">
              <div className="w-16 h-12 rounded-2xl bg-white/30 backdrop-blur-md flex items-center justify-center shadow-inner">
                <StrangerLogo className="w-11 h-7" />
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center px-4">
              {/* Animated SVG Waveform */}
              <svg viewBox="0 0 220 60" className="w-full h-14">
                <path
                  d="M0 30 L32 30 L42 18 L52 44 L64 8 L76 52 L88 20 L98 38 L108 12 L120 48 L132 22 L144 35 L154 26 L166 30 L220 30"
                  fill="none"
                  stroke="#fff7ed"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={isSpeaking ? "opacity-95" : "opacity-60"}
                />
              </svg>
              <span className="mt-1 text-[11px] font-semibold text-white/95 tracking-wide drop-shadow">
                Stranger Lounge - Duo
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Top-right City Skyline Night Window */}
      <div className="hidden sm:block absolute right-[2%] top-[4%] w-[33%] max-w-[430px] h-[28%] skew-y-3 rounded-2xl overflow-hidden border-[3px] border-slate-900/80 shadow-2xl bg-gradient-to-b from-[#1e3a8a] via-[#3730a3] to-[#4f46e5]">
        {/* Stars */}
        <div className="absolute top-3 left-8 w-1 h-1 rounded-full bg-white/80" />
        <div className="absolute top-7 left-24 w-1 h-1 rounded-full bg-amber-200/80" />
        <div className="absolute top-4 right-16 w-1.5 h-1.5 rounded-full bg-white/70" />
        {/* Skyline silhouette */}
        <div className="absolute inset-x-0 bottom-0 h-[62%] flex items-end gap-1 px-2 opacity-80">
          {[42, 68, 52, 85, 60, 92, 48, 76, 64, 88, 55, 72].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 bg-indigo-950/90 rounded-t-sm relative overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-0.5 p-1 opacity-55">
                <span className="h-1 bg-amber-200/70 rounded-[1px]" />
                <span className="h-1 bg-sky-200/50 rounded-[1px]" />
                <span className="h-1 bg-amber-200/40 rounded-[1px]" />
                <span className="h-1 bg-amber-100/70 rounded-[1px]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lounge-specific circular center sofa + rugs */}
      {mode === "lounge" && (
        <>
          {/* Top-right green rug under beanbags */}
          <div className="hidden md:block absolute left-[48%] top-[21%] w-[34%] h-[20%] rounded-[50%] bg-[#2f4538]/85 border border-emerald-200/10 shadow-inner" />

          {/* Center circular blue sofa ring */}
          <div className="hidden md:flex items-center justify-center absolute left-[32%] top-[38%] w-[36%] h-[34%] rounded-[50%] bg-gradient-to-b from-[#4f5bd5] to-[#343d9e] shadow-[0_20px_50px_rgba(15,23,42,0.7),0_0_25px_rgba(99,102,241,0.5)] border-4 border-indigo-400/40">
            <div className="w-[54%] h-[54%] rounded-[50%] bg-[#2a2344]/95 flex items-center justify-center shadow-inner">
              <div className="w-16 h-12 rounded-[50%] bg-slate-800/90 border border-white/15 flex items-center justify-center">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-100 via-rose-200 to-purple-300 shadow-[0_0_24px_rgba(253,224,71,0.85)]" />
              </div>
            </div>
          </div>

          {/* Bottom-left purple rug */}
          <div className="hidden md:block absolute left-[10%] top-[64%] w-[22%] h-[24%] -rotate-6 rounded-3xl bg-purple-900/55 border border-purple-300/15" />

          {/* Bottom-right pink rug */}
          <div className="hidden md:block absolute right-[10%] top-[65%] w-[25%] h-[24%] rotate-3 rounded-3xl bg-rose-300/35 border border-rose-200/20" />
        </>
      )}

      {/* Duo-specific cozy 2-sofa centerpiece */}
      {mode === "duo" && (
        <div className="hidden md:block absolute left-[31%] top-[46%] w-[38%] h-[28%] rounded-3xl bg-amber-100/20 border border-amber-100/15 backdrop-blur-[1px]" />
      )}

      {/* Ambient warm lamp glows */}
      <div className="absolute left-[31%] top-[14%] w-24 h-24 rounded-full bg-amber-300/15 blur-2xl" />
      <div className="absolute right-[26%] top-[40%] w-40 h-40 rounded-full bg-fuchsia-400/15 blur-3xl" />
    </div>
  );
}
