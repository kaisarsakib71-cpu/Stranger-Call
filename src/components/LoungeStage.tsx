"use client";

import React from "react";
import { AudioLines, Play, Plus, Sparkles } from "lucide-react";
import { LoungeSeat, RoomPreset } from "@/types/lounge";
import { AvatarBadge } from "@/components/AvatarBadge";
import { LoungeBackdrop } from "@/components/LoungeBackdrop";

interface LoungeStageProps {
  room: RoomPreset;
  mySeatId: string | null;
  myMicOn: boolean;
  isMatching: boolean;
  onSelectSeat: (seatId: string) => void;
  onJoinRandom: () => void;
}

export function LoungeStage({
  room,
  mySeatId,
  myMicOn,
  isMatching,
  onSelectSeat,
  onJoinRandom,
}: LoungeStageProps) {
  const occupiedCount = room.seats.filter((s) => s.occupant !== null).length;

  const renderSeat = (seat: LoungeSeat, isMobileGrid = false) => {
    const isMine = mySeatId === seat.id;
    const occupant = isMine
      ? {
          id: "me",
          name: "You",
          avatar: "you" as const,
          isSpeaking: myMicOn,
          isMuted: !myMicOn,
        }
      : seat.occupant;

    if (!occupant) {
      return (
        <button
          key={seat.id}
          type="button"
          onClick={() => onSelectSeat(seat.id)}
          className={`group flex flex-col items-center justify-center transition-all cursor-pointer ${
            isMobileGrid
              ? "p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-dashed border-white/35 hover:bg-white/20"
              : ""
          }`}
          title="Click to join this voice seat"
          aria-label={`Join seat ${seat.id}`}
        >
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-dashed border-white/80 bg-slate-900/45 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 group-hover:border-amber-300 group-hover:bg-amber-400/30 transition-all shadow-[0_6px_20px_rgba(0,0,0,0.45)]">
            <Plus className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span
            className={`mt-1 px-2 py-0.5 rounded-full bg-slate-900/75 text-[10px] font-semibold text-amber-100 transition-opacity ${
              isMobileGrid ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            Join
          </span>
        </button>
      );
    }

    return (
      <div
        key={seat.id}
        className={
          isMobileGrid
            ? "flex flex-col items-center justify-center p-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15"
            : ""
        }
      >
        <AvatarBadge
          name={occupant.name}
          avatar={occupant.avatar}
          isSpeaking={occupant.isSpeaking}
          isMuted={occupant.isMuted}
          isYou={isMine}
          onClick={() => onSelectSeat(seat.id)}
        />
      </div>
    );
  };

  return (
    <div className="relative flex-1 w-full h-full overflow-hidden">
      <LoungeBackdrop mode="lounge" />

      {/* DESKTOP / TABLET ISOMETRIC STAGE */}
      <div className="hidden md:block relative w-full h-full z-10">
        {room.seats.map((seat) => (
          <div
            key={seat.id}
            style={{ left: `${seat.x}%`, top: `${seat.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            {renderSeat(seat, false)}
          </div>
        ))}
      </div>

      {/* MOBILE RESPONSIVE STAGE (< md) */}
      <div className="md:hidden relative z-10 flex flex-col gap-3 px-4 pt-20 pb-36 h-full overflow-y-auto">
        {/* Mobile Room Summary Banner */}
        <div className="rounded-2xl bg-white/15 backdrop-blur-xl border border-white/25 p-3.5 text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-200">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{room.ambientTag}</span>
            </div>
            <h2 className="text-base font-bold mt-0.5">{room.name}</h2>
            <p className="text-xs text-white/80">{occupiedCount} speakers in room</p>
          </div>
          <button
            type="button"
            onClick={onJoinRandom}
            disabled={isMatching}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ff9f5a] via-[#ffb870] to-[#f48fb1] text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5 active:scale-95 transition-transform disabled:opacity-60"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isMatching ? "Matching..." : "Join Random"}</span>
          </button>
        </div>

        {/* Mobile Interactive Seats Grid */}
        <div className="grid grid-cols-3 gap-2.5">
          {room.seats.map((seat) => renderSeat(seat, true))}
        </div>
      </div>

      {/* DESKTOP RIGHT FLOATING CARD: Voice Chat / Join Random */}
      <div className="hidden md:flex flex-col items-center text-center w-[216px] absolute right-5 top-1/2 -translate-y-1/2 z-20 rounded-3xl bg-white/92 backdrop-blur-2xl border border-white shadow-[0_20px_50px_rgba(15,23,42,0.35)] p-5">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-[15px]">
          <AudioLines className="w-5 h-5 text-indigo-600" />
          <span>Voice Chat</span>
        </div>
        <p className="text-[12.5px] text-slate-600 font-medium mt-1.5 leading-snug">
          Join a seat to start chatting!
        </p>

        <button
          type="button"
          onClick={onJoinRandom}
          disabled={isMatching}
          className="mt-4 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#ffa45b] via-[#ffbe76] to-[#f3a6c8] hover:brightness-105 active:scale-[0.98] text-slate-900 font-bold text-[13.5px] shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70"
        >
          <Play className="w-4 h-4 fill-slate-900" />
          <span>{isMatching ? "Finding..." : "Join Random"}</span>
        </button>

        <span className="mt-2.5 text-[11px] text-slate-500 font-medium">
          Instant 1-on-1 Duo Match
        </span>
      </div>
    </div>
  );
}
