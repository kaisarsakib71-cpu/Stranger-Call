"use client";

import React from "react";
import {
  Home,
  Volume2,
  Smile,
  Sparkles,
  Gamepad2,
  Headphones,
  Settings,
  HelpCircle,
  Crown,
  X,
} from "lucide-react";
import { NavSection } from "@/types/lounge";

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onOpenSettings: () => void;
  onOpenHelp: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string; icon: React.ElementType }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "voice-rooms", label: "Voice Rooms", icon: Volume2 },
  { id: "chill-zone", label: "Chill Zone", icon: Smile },
  { id: "anime-vibes", label: "Anime Vibes", icon: Sparkles },
  { id: "gaming-room", label: "Gaming Room", icon: Gamepad2 },
  { id: "hangout", label: "Hangout", icon: Headphones },
];

export function StrangerLogo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 44" className={className} fill="none">
      <defs>
        <linearGradient id="strangerWaveGrad" x1="0" y1="0" x2="64" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="48%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <path
        d="M12 29C8 24 8 15 15 11C22 7 28 16 32 23C36 30 43 36 50 31C57 26 56 15 49 11"
        stroke="url(#strangerWaveGrad)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sidebar({
  activeSection,
  onSelectSection,
  onOpenSettings,
  onOpenHelp,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const sidebarBody = (
    <div className="flex flex-col h-full justify-between px-4 py-5 select-none">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 mb-6">
          <div className="flex items-center gap-3">
            <StrangerLogo className="w-10 h-8 shrink-0 drop-shadow-sm" />
            <div className="leading-tight">
              <span className="block text-[17px] font-bold tracking-tight text-slate-900">
                Stranger
              </span>
              <span className="block text-[17px] font-bold tracking-tight text-slate-900 -mt-1">
                Lounge
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-xl bg-white/60 text-slate-700 hover:bg-white"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-[14px] font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-[#ffd4a3] via-[#ffe0b8] to-[#f8d7e3] text-slate-900 shadow-sm ring-1 ring-white/80"
                    : "text-slate-700 hover:bg-white/45 hover:text-slate-900"
                }`}
              >
                <Icon
                  className={`w-4.5 h-4.5 ${
                    isActive ? "text-slate-900" : "text-slate-600"
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="my-4 h-px bg-slate-400/25 mx-2" />

        {/* Utility Links */}
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => {
              onOpenSettings();
              onCloseMobile();
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-[14px] font-semibold text-slate-700 hover:bg-white/45 hover:text-slate-900 transition-all"
          >
            <Settings className="w-4.5 h-4.5 text-slate-600" />
            <span>Settings</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenHelp();
              onCloseMobile();
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-[14px] font-semibold text-slate-700 hover:bg-white/45 hover:text-slate-900 transition-all"
          >
            <HelpCircle className="w-4.5 h-4.5 text-slate-600" />
            <span>Help</span>
          </button>
        </div>
      </div>

      {/* Bottom Stranger Lounge Promo Card */}
      <div className="mt-6 rounded-2xl bg-gradient-to-br from-white/75 via-amber-50/70 to-indigo-100/75 backdrop-blur-xl border border-white/80 p-4 text-center shadow-sm">
        <div className="mx-auto mb-2 w-8 h-8 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600">
          <Crown className="w-4.5 h-4.5" />
        </div>
        <div className="text-[13.5px] font-bold text-slate-900">
          Stranger Lounge
        </div>
        <div className="text-[11px] font-medium text-slate-600 mt-0.5">
          Talk + Chill + Make Friends
        </div>
        <div className="mt-2.5 flex justify-center">
          <StrangerLogo className="w-8 h-4" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Glassmorphic Sidebar */}
      <aside className="hidden lg:flex lg:w-[228px] lg:shrink-0 flex-col bg-gradient-to-b from-[#e9e4f5]/95 via-[#f4e5e8]/92 to-[#f7e7d8]/95 backdrop-blur-2xl border-r border-white/40 z-20">
        {sidebarBody}
      </aside>

      {/* Mobile Slide-over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <aside className="relative w-68 max-w-[82vw] h-full bg-gradient-to-b from-[#ede8f8] via-[#f7e8eb] to-[#fae9db] shadow-2xl z-10">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
}
