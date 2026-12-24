"use client";

import React from "react";

interface LoungeBackdropProps {
  mode: "lounge" | "duo";
  isSpeaking?: boolean;
}

export function LoungeBackdrop({ mode, isSpeaking = true }: LoungeBackdropProps) {
  const imageSrc =
    mode === "lounge" ? "/images/lounge-bg.jpg" : "/images/duo-bg.jpg";
  const imageAlt =
    mode === "lounge"
      ? "Stranger Lounge cozy twilight voice room"
      : "Private Duo Chat cozy 1-on-1 voice room";

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none bg-[#1c1538]">
      {/* Real UI Design Room Illustration (cropped from right to hide baked-in sidebar) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt={imageAlt}
        className="w-full h-full object-cover object-center md:scale-[1.15] md:origin-right transition-opacity duration-500"
      />

      {/* Subtle ambient vignette so interactive HUD & mobile seats stay crisp */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          mode === "duo" && isSpeaking
            ? "bg-gradient-to-t from-[#140f26]/65 via-transparent to-[#140f26]/30"
            : "bg-gradient-to-t from-[#140f26]/70 via-[#140f26]/10 to-[#140f26]/35"
        }`}
      />
    </div>
  );
}
