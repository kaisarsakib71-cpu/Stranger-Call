"use client";

import React from "react";
import { AudioLines, Rocket, UserCheck, Sparkles, MapPin } from "lucide-react";
import { StrangerProfile } from "@/types/lounge";
import { AvatarGraphic } from "@/components/AvatarBadge";
import { LoungeBackdrop } from "@/components/LoungeBackdrop";

interface DuoChatStageProps {
  stranger: StrangerProfile;
  elapsedSeconds: number;
  myMicOn: boolean;
  strangerSpeaking: boolean;
  profileRevealed: boolean;
  activeIcebreaker: string | null;
  onSendIcebreaker: () => void;
  onToggleRevealProfile: () => void;
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function VoiceBubble({ active, accent = "indigo" }: { active: boolean; accent?: "indigo" | "amber" }) {
  const bars = [12, 22, 16, 28, 18, 24, 14];
  return (
    <div className="px-4 py-2 rounded-2xl bg-white/85 backdrop-blur-xl border border-white shadow-lg flex items-center gap-1 h-10">
      {bars.map((h, i) => (
        <span
          key={i}
          style={{
            height: active ? `${h}px` : "6px",
            animationDelay: `${i * 0.12}s`,
          }}
          className={`w-1 rounded-full transition-all duration-300 ${
            active ? "animate-wave-bar" : "opacity-40"
          } ${accent === "indigo" ? "bg-indigo-600" : "bg-amber-500"}`}
        />
      ))}
    </div>
  );
}

export function DuoChatStage({
  stranger,
  elapsedSeconds,
  myMicOn,
  strangerSpeaking,
  profileRevealed,
  activeIcebreaker,
  onSendIcebreaker,
  onToggleRevealProfile,
}: DuoChatStageProps) {
  return (
    <div className="relative flex-1 w-full h-full overflow-hidden">
      <LoungeBackdrop mode="duo" isSpeaking={myMicOn || strangerSpeaking} />

      {/* Active Icebreaker Toast */}
      {activeIcebreaker && (
        <div className="absolute top-20 sm:top-24 left-1/2 -translate-x-1/2 z-30 w-[90%] max-w-md rounded-2xl bg-white/90 backdrop-blur-xl border border-amber-200 px-4 py-3 shadow-2xl flex items-start gap-2.5 animate-float-slow">
          <div className="w-7 h-7 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
              Icebreaker Sent
            </div>
            <p className="text-[13px] font-semibold text-slate-800 leading-snug mt-0.5">
              &ldquo;{activeIcebreaker}&rdquo;
            </p>
          </div>
        </div>
      )}

      {/* CENTER CONVERSATION STAGE */}
      <div className="relative z-10 h-full flex flex-col md:flex-row items-center justify-center px-4 pt-20 pb-36 md:py-16 gap-6 md:gap-12 md:pr-60 overflow-y-auto">
        {/* Two-Sofa Duo Visual */}
        <div className="flex items-center justify-center gap-4 sm:gap-10 mt-2 md:mt-10">
          {/* YOU */}
          <div className="flex flex-col items-center">
            <div className="mb-3">
              <VoiceBubble active={myMicOn} accent="indigo" />
            </div>
            <div className="relative p-3 sm:p-4 rounded-3xl bg-gradient-to-b from-slate-100/90 to-slate-200/85 border border-white shadow-2xl flex flex-col items-center">
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 shadow-md ${
                  myMicOn ? "border-emerald-400 ring-4 ring-emerald-400/25" : "border-slate-300"
                }`}
              >
                <AvatarGraphic style="you" />
              </div>
              <span className="mt-2 px-3 py-0.5 rounded-full bg-indigo-600 text-white text-xs font-bold">
                You {myMicOn ? "• Live" : "• Muted"}
              </span>
            </div>
          </div>

          {/* Glowing Orb Table */}
          <div className="hidden sm:flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-100 via-rose-200 to-purple-300 shadow-[0_0_32px_rgba(253,224,71,0.85)] animate-float-slow" />
          </div>

          {/* STRANGER */}
          <div className="flex flex-col items-center">
            <div className="mb-3">
              <VoiceBubble active={strangerSpeaking} accent="amber" />
            </div>
            <div className="relative p-3 sm:p-4 rounded-3xl bg-gradient-to-b from-slate-100/90 to-slate-200/85 border border-white shadow-2xl flex flex-col items-center">
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 shadow-md ${
                  strangerSpeaking
                    ? "border-emerald-400 ring-4 ring-emerald-400/25"
                    : "border-slate-300"
                }`}
              >
                <AvatarGraphic style={stranger.avatar} />
              </div>
              <span className="mt-2 px-3 py-0.5 rounded-full bg-slate-800 text-white text-xs font-bold">
                {profileRevealed ? stranger.displayName : "Stranger"}
              </span>
            </div>
          </div>
        </div>

        {/* MOBILE DUO CHAT CARD (< md) */}
        <div className="md:hidden w-full max-w-sm rounded-3xl bg-white/85 backdrop-blur-2xl border border-white shadow-2xl p-4">
          <DuoCardContent
            stranger={stranger}
            elapsedSeconds={elapsedSeconds}
            profileRevealed={profileRevealed}
            onSendIcebreaker={onSendIcebreaker}
            onToggleRevealProfile={onToggleRevealProfile}
          />
        </div>
      </div>

      {/* DESKTOP RIGHT FLOATING CARD: Duo Chat */}
      <div className="hidden md:block w-[226px] absolute right-5 top-1/2 -translate-y-1/2 z-20 rounded-3xl bg-white/80 backdrop-blur-2xl border border-white/85 shadow-[0_20px_50px_rgba(15,23,42,0.3)] p-5">
        <DuoCardContent
          stranger={stranger}
          elapsedSeconds={elapsedSeconds}
          profileRevealed={profileRevealed}
          onSendIcebreaker={onSendIcebreaker}
          onToggleRevealProfile={onToggleRevealProfile}
        />
      </div>
    </div>
  );
}

function DuoCardContent({
  stranger,
  elapsedSeconds,
  profileRevealed,
  onSendIcebreaker,
  onToggleRevealProfile,
}: {
  stranger: StrangerProfile;
  elapsedSeconds: number;
  profileRevealed: boolean;
  onSendIcebreaker: () => void;
  onToggleRevealProfile: () => void;
}) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 text-slate-900 font-bold text-[15px]">
        <AudioLines className="w-5 h-5 text-indigo-600" />
        <span>Duo Chat</span>
      </div>
      <span className="text-[12px] font-medium text-slate-500 mt-0.5">
        {profileRevealed ? `You & ${stranger.displayName}` : "You & Stranger"}
      </span>

      <div className="mt-3.5">
        <div className="text-[11px] font-semibold text-slate-500">Time Connected:</div>
        <div className="text-[16px] font-bold font-mono text-slate-900 tracking-tight">
          {formatDuration(elapsedSeconds)}
        </div>
      </div>

      <div className="mt-3">
        <div className="text-[11px] font-semibold text-slate-500">Mutual Interests:</div>
        <div className="text-[12.5px] font-bold text-slate-800 mt-0.5 leading-snug">
          {stranger.mutualInterests.join(", ")}
        </div>
      </div>

      {profileRevealed && (
        <div className="mt-3 rounded-xl bg-indigo-50/90 border border-indigo-100 p-2.5 text-left">
          <div className="flex items-center justify-between text-xs font-bold text-indigo-900">
            <span>{stranger.handle}</span>
            <span className="flex items-center gap-0.5 text-[10px] font-semibold text-indigo-600">
              <MapPin className="w-3 h-3" />
              {stranger.country}
            </span>
          </div>
          <p className="text-[11px] text-slate-600 mt-1 leading-snug">{stranger.bio}</p>
        </div>
      )}

      <button
        type="button"
        onClick={onSendIcebreaker}
        className="mt-4 w-full py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/80 text-slate-800 font-semibold text-[12.5px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        <Rocket className="w-3.5 h-3.5 text-rose-500" />
        <span>Send Icebreaker</span>
      </button>

      <button
        type="button"
        onClick={onToggleRevealProfile}
        className={`mt-2 w-full py-2.5 px-3 rounded-xl font-bold text-[12.5px] border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
          profileRevealed
            ? "bg-emerald-50 border-emerald-200 text-emerald-700"
            : "bg-white hover:bg-slate-50 border-slate-200 text-slate-900 shadow-sm"
        }`}
      >
        <UserCheck className="w-3.5 h-3.5" />
        <span>{profileRevealed ? "Profile Revealed" : "Reveal Profile"}</span>
      </button>
    </div>
  );
}
