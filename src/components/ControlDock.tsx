"use client";

import React from "react";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  PhoneOff,
  SkipForward,
  Flag,
  Settings,
} from "lucide-react";
import { ViewMode } from "@/types/lounge";

interface ControlDockProps {
  mode: ViewMode;
  onlineCount: number;
  myMicOn: boolean;
  speakerOn: boolean;
  onToggleMic: () => void;
  onToggleSpeaker: () => void;
  onLeaveOrEnd: () => void;
  onNext: () => void;
  onOpenReport: () => void;
  onOpenSettings: () => void;
}

export function ControlDock({
  mode,
  onlineCount,
  myMicOn,
  speakerOn,
  onToggleMic,
  onToggleSpeaker,
  onLeaveOrEnd,
  onNext,
  onOpenReport,
  onOpenSettings,
}: ControlDockProps) {
  return (
    <div className="absolute inset-x-0 bottom-3 sm:bottom-4 z-30 px-3 sm:px-5 flex flex-col sm:flex-row items-center justify-between gap-2.5 pointer-events-none">
      {/* Bottom-left Status Pill */}
      <div className="hidden lg:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/80 shadow-lg pointer-events-auto">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[12.5px] font-semibold text-slate-800">
          {mode === "duo"
            ? "Duo Connected • Safe Space"
            : `${onlineCount.toLocaleString()} online right now`}
        </span>
      </div>

      {/* Center Dark Control Dock */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 px-3 sm:px-4 py-2 rounded-2xl sm:rounded-3xl bg-[#181726]/92 backdrop-blur-2xl border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.5)] pointer-events-auto">
        <button
          type="button"
          onClick={onToggleMic}
          className={`flex flex-col items-center justify-center w-14 sm:w-16 py-1.5 rounded-xl transition-colors cursor-pointer ${
            myMicOn
              ? "text-white hover:bg-white/10"
              : "text-rose-300 bg-rose-500/15 hover:bg-rose-500/25"
          }`}
        >
          {myMicOn ? <Mic className="w-4.5 h-4.5" /> : <MicOff className="w-4.5 h-4.5" />}
          <span className="text-[10.5px] font-semibold mt-1">
            {myMicOn ? "Mic On" : "Muted"}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleSpeaker}
          className={`flex flex-col items-center justify-center w-14 sm:w-16 py-1.5 rounded-xl transition-colors cursor-pointer ${
            speakerOn
              ? "text-white hover:bg-white/10"
              : "text-amber-300 bg-amber-500/15 hover:bg-amber-500/25"
          }`}
        >
          {speakerOn ? (
            <Volume2 className="w-4.5 h-4.5" />
          ) : (
            <VolumeX className="w-4.5 h-4.5" />
          )}
          <span className="text-[10.5px] font-semibold mt-1">
            {speakerOn ? "Speaker" : "Deafen"}
          </span>
        </button>

        <button
          type="button"
          onClick={onLeaveOrEnd}
          className="px-4 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ff6b5b] to-[#f44336] hover:brightness-110 active:scale-95 text-white font-bold text-[13px] shadow-lg flex items-center gap-2 transition-all cursor-pointer mx-1"
        >
          <PhoneOff className="w-4 h-4" />
          <span>{mode === "duo" ? "End Call" : "Leave"}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="flex flex-col items-center justify-center w-16 sm:w-20 py-1.5 rounded-xl text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <SkipForward className="w-4.5 h-4.5" />
          <span className="text-[10.5px] font-semibold mt-1 truncate">
            {mode === "duo" ? "Next Stranger" : "Next"}
          </span>
        </button>
      </div>

      {/* Bottom-right Report & Settings */}
      <div className="hidden sm:flex items-center gap-2 pointer-events-auto">
        <button
          type="button"
          onClick={onOpenReport}
          className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white/80 hover:bg-white backdrop-blur-xl border border-white/80 text-slate-800 text-[12.5px] font-semibold shadow-lg transition-all cursor-pointer"
        >
          <Flag className="w-3.5 h-3.5 text-rose-500" />
          <span>Report</span>
        </button>
        <button
          type="button"
          onClick={onOpenSettings}
          className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white/80 hover:bg-white backdrop-blur-xl border border-white/80 text-slate-800 text-[12.5px] font-semibold shadow-lg transition-all cursor-pointer"
        >
          <Settings className="w-3.5 h-3.5 text-slate-700" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
}
