"use client";

import React from "react";
import { Mic, MicOff, AudioLines } from "lucide-react";
import { AvatarStyle } from "@/types/lounge";

interface AvatarGraphicProps {
  style: AvatarStyle;
  className?: string;
}

export function AvatarGraphic({ style, className = "w-full h-full" }: AvatarGraphicProps) {
  switch (style) {
    case "anime-girl-blue":
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#dbeafe" />
          <path d="M16 74c2-16 14-22 24-22s22 6 24 22" fill="#3b82f6" />
          <circle cx="40" cy="36" r="18" fill="#ffe4d6" />
          <path d="M19 38c0-15 9-25 21-25s21 10 21 25c-4-7-10-10-21-10s-17 3-21 10z" fill="#38bdf8" />
          <path d="M17 36c-2 10 1 20 5 26l4-18-9-8zm46 0c2 10-1 20-5 26l-4-18 9-8z" fill="#0284c7" />
          <circle cx="33" cy="38" r="2.5" fill="#1e293b" />
          <circle cx="47" cy="38" r="2.5" fill="#1e293b" />
          <path d="M37 45c2 2 4 2 6 0" stroke="#e11d48" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "pepe-chill":
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#bbf7d0" />
          <path d="M14 78c4-14 14-20 26-20s22 6 26 20" fill="#2563eb" />
          <ellipse cx="40" cy="43" rx="22" ry="18" fill="#4ade80" />
          <circle cx="31" cy="31" r="7" fill="#4ade80" />
          <circle cx="49" cy="31" r="7" fill="#4ade80" />
          <ellipse cx="31" cy="32" rx="5" ry="3.5" fill="#ffffff" />
          <ellipse cx="49" cy="32" rx="5" ry="3.5" fill="#ffffff" />
          <circle cx="32" cy="32" r="2" fill="#0f172a" />
          <circle cx="48" cy="32" r="2" fill="#0f172a" />
          <path d="M26 49c8 3 20 3 28 0" stroke="#15803d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "anime-girl-brown":
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#ffedd5" />
          <path d="M16 76c3-16 14-22 24-22s21 6 24 22" fill="#9a3412" />
          <circle cx="40" cy="37" r="17" fill="#fde2d0" />
          <path d="M20 37c0-15 9-24 20-24s20 9 20 24c-5-8-12-11-20-11s-15 3-20 11z" fill="#7c2d12" />
          <circle cx="33" cy="39" r="2.5" fill="#1e293b" />
          <circle cx="47" cy="39" r="2.5" fill="#1e293b" />
          <path d="M36 46c2.5 2 5.5 2 8 0" stroke="#be123c" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "anime-girl-dark":
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#e0e7ff" />
          <path d="M16 76c3-16 14-22 24-22s21 6 24 22" fill="#312e81" />
          <path d="M18 35c0-16 10-24 22-24s22 8 22 24l3 24H15l3-24z" fill="#1e1b4b" />
          <circle cx="40" cy="38" r="16" fill="#ffe4d6" />
          <path d="M22 33c5-9 12-12 18-12s13 3 18 12c-5-3-12-4-18-4s-13 1-18 4z" fill="#1e1b4b" />
          <circle cx="34" cy="39" r="2.5" fill="#1e293b" />
          <circle cx="46" cy="39" r="2.5" fill="#1e293b" />
          <circle cx="30" cy="43" r="2.5" fill="#fda4af" opacity="0.7" />
          <circle cx="50" cy="43" r="2.5" fill="#fda4af" opacity="0.7" />
          <path d="M37 46c2 2 4 2 6 0" stroke="#e11d48" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "anime-boy-silver":
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#f1f5f9" />
          <path d="M16 76c3-16 14-22 24-22s21 6 24 22" fill="#475569" />
          <circle cx="40" cy="37" r="17" fill="#fde6d8" />
          <path d="M20 35c1-14 10-22 20-22s19 8 20 22l-5-5-6 4-9-6-8 6-6-4-6 5z" fill="#cbd5e1" />
          <circle cx="34" cy="39" r="2.4" fill="#334155" />
          <circle cx="46" cy="39" r="2.4" fill="#334155" />
          <path d="M37 46h6" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "anime-girl-ribbon":
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#fce7f3" />
          <path d="M16 76c3-16 14-22 24-22s21 6 24 22" fill="#be185d" />
          <circle cx="40" cy="38" r="16" fill="#ffe4d6" />
          <path d="M21 36c2-14 10-22 19-22s17 8 19 22c-6-6-12-8-19-8s-13 2-19 8z" fill="#1e293b" />
          <path d="M26 20l8 4-6 5-2-9zm28 0l-8 4 6 5 2-9z" fill="#f43f5e" />
          <circle cx="34" cy="39" r="2.5" fill="#1e293b" />
          <circle cx="46" cy="39" r="2.5" fill="#1e293b" />
          <path d="M36 46c2.5 2.5 5.5 2.5 8 0" stroke="#e11d48" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "glasses-bro":
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#fef3c7" />
          <path d="M16 76c3-16 14-22 24-22s21 6 24 22" fill="#1f2937" />
          <circle cx="40" cy="37" r="17" fill="#a16207" />
          <path d="M23 30c2-11 9-16 17-16s15 5 17 16c-5-4-11-5-17-5s-12 1-17 5z" fill="#111827" />
          <rect x="27" y="34" width="10" height="7" rx="2" fill="none" stroke="#111827" strokeWidth="2" />
          <rect x="43" y="34" width="10" height="7" rx="2" fill="none" stroke="#111827" strokeWidth="2" />
          <line x1="37" y1="37" x2="43" y2="37" stroke="#111827" strokeWidth="2" />
          <path d="M36 47c2.5 2 5.5 2 8 0" stroke="#fef3c7" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "husky":
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#e2e8f0" />
          <polygon points="20,34 25,14 36,28" fill="#475569" />
          <polygon points="60,34 55,14 44,28" fill="#475569" />
          <circle cx="40" cy="43" r="20" fill="#475569" />
          <path d="M24 44c0-10 8-16 16-16s16 6 16 16c0 10-7 17-16 17s-16-7-16-17z" fill="#f8fafc" />
          <circle cx="33" cy="40" r="2.5" fill="#0284c7" />
          <circle cx="47" cy="40" r="2.5" fill="#0284c7" />
          <ellipse cx="40" cy="47" rx="4" ry="3" fill="#0f172a" />
          <path d="M36 52c2 2 6 2 8 0" stroke="#0f172a" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "penguin":
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#dbeafe" />
          <circle cx="40" cy="44" r="22" fill="#0284c7" />
          <ellipse cx="40" cy="48" rx="16" ry="17" fill="#ffffff" />
          <circle cx="33" cy="38" r="2.5" fill="#0f172a" />
          <circle cx="47" cy="38" r="2.5" fill="#0f172a" />
          <polygon points="35,44 45,44 40,51" fill="#f59e0b" />
        </svg>
      );
    case "pink-anime":
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#fdf2f8" />
          <path d="M16 76c3-16 14-22 24-22s21 6 24 22" fill="#ec4899" />
          <path d="M18 36c0-16 10-24 22-24s22 8 22 24l2 22H16l2-22z" fill="#f472b6" />
          <circle cx="40" cy="38" r="16" fill="#ffe4d6" />
          <path d="M23 33c5-8 11-11 17-11s12 3 17 11c-5-3-11-4-17-4s-12 1-17 4z" fill="#f472b6" />
          <circle cx="34" cy="39" r="2.5" fill="#1e293b" />
          <circle cx="46" cy="39" r="2.5" fill="#1e293b" />
          <path d="M36 46c2.5 2 5.5 2 8 0" stroke="#db2777" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "gamer-boy":
    case "you":
    default:
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect width="80" height="80" fill="#ede9fe" />
          <path d="M16 76c3-16 14-22 24-22s21 6 24 22" fill="#4f46e5" />
          <circle cx="40" cy="38" r="16.5" fill="#ffe4d6" />
          <path d="M20 35c2-14 10-22 20-22s18 8 20 22c-6-6-12-8-20-8s-14 2-20 8z" fill="#3b2f2f" />
          <circle cx="34" cy="39" r="2.5" fill="#1e293b" />
          <circle cx="46" cy="39" r="2.5" fill="#1e293b" />
          <path d="M36 46c2.5 2 5.5 2 8 0" stroke="#e11d48" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
  }
}

interface AvatarBadgeProps {
  name: string;
  avatar: AvatarStyle;
  isSpeaking: boolean;
  isMuted: boolean;
  isYou?: boolean;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

export function AvatarBadge({
  name,
  avatar,
  isSpeaking,
  isMuted,
  isYou = false,
  size = "md",
  onClick,
}: AvatarBadgeProps) {
  const sizeClasses =
    size === "sm"
      ? "w-11 h-11"
      : size === "lg"
      ? "w-16 h-16"
      : "w-12 h-12 sm:w-14 sm:h-14";

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex flex-col items-center focus:outline-none"
      title={`${name}${isYou ? " (You)" : ""}${isMuted ? " • Muted" : isSpeaking ? " • Speaking" : ""}`}
    >
      {/* Pulsing speaking ring */}
      {isSpeaking && !isMuted && (
        <span
          className={`absolute inset-0 rounded-full border-2 border-emerald-400 animate-pulse-ring pointer-events-none ${sizeClasses}`}
        />
      )}

      <div
        className={`relative rounded-full overflow-hidden border-[3px] shadow-lg transition-transform duration-200 group-hover:scale-105 ${sizeClasses} ${
          isMuted
            ? "border-white/90"
            : isSpeaking
            ? "border-emerald-400 ring-2 ring-emerald-400/40"
            : "border-white/90"
        }`}
      >
        <AvatarGraphic style={avatar} />
      </div>

      {/* Status mic/wave badge */}
      <span
        className={`absolute -bottom-0.5 -right-0.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center border-2 border-white shadow-md ${
          isMuted
            ? "bg-rose-500 text-white"
            : isSpeaking
            ? "bg-emerald-500 text-white"
            : "bg-emerald-500 text-white"
        }`}
      >
        {isMuted ? (
          <MicOff className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
        ) : isSpeaking ? (
          <AudioLines className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
        ) : (
          <Mic className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
        )}
      </span>

      {/* Name tag on hover or for You */}
      <span
        className={`mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-tight backdrop-blur-md transition-opacity ${
          isYou
            ? "bg-indigo-600/90 text-white opacity-100"
            : "bg-slate-900/75 text-white opacity-0 group-hover:opacity-100"
        }`}
      >
        {isYou ? "You" : name}
      </span>
    </button>
  );
}
