"use client";

import React, { useEffect, useState } from "react";
import {
  AudioLines,
  Bell,
  Maximize2,
  Minimize2,
  Menu,
  MessageCircle,
  Loader2,
  Flag,
  Settings as SettingsIcon,
} from "lucide-react";
import { AudioSettings, NavSection, ViewMode } from "@/types/lounge";
import { ICEBREAKERS, ROOM_PRESETS, STRANGER_PROFILES } from "@/data/mockData";
import { Sidebar } from "@/components/Sidebar";
import { LoungeStage } from "@/components/LoungeStage";
import { DuoChatStage } from "@/components/DuoChatStage";
import { ControlDock } from "@/components/ControlDock";
import { AvatarGraphic } from "@/components/AvatarBadge";
import {
  HelpModal,
  ReportModal,
  SettingsModal,
  VoiceRoomsDirectoryModal,
} from "@/components/Modals";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<NavSection>("home");
  const [viewMode, setViewMode] = useState<ViewMode>("lounge");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Lounge state
  const [mySeatId, setMySeatId] = useState<string | null>(null);
  const [myMicOn, setMyMicOn] = useState(true);
  const [speakerOn, setSpeakerOn] = useState(true);

  // Matchmaking & Duo Chat state
  const [isMatching, setIsMatching] = useState(false);
  const [strangerIdx, setStrangerIdx] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(252); // 04:12 default preview
  const [strangerSpeaking, setStrangerSpeaking] = useState(true);
  const [profileRevealed, setProfileRevealed] = useState(false);
  const [activeIcebreaker, setActiveIcebreaker] = useState<string | null>(null);

  // UI & Modals state
  const [showNotifications, setShowNotifications] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [roomsModalOpen, setRoomsModalOpen] = useState(false);

  const [audioSettings, setAudioSettings] = useState<AudioSettings>({
    noiseSuppression: true,
    echoCancellation: true,
    spatialAudio: true,
    safeSpaceFilter: true,
    inputVolume: 85,
    outputVolume: 90,
  });

  const currentRoom = ROOM_PRESETS[activeSection] ?? ROOM_PRESETS.home;
  const currentStranger = STRANGER_PROFILES[strangerIdx % STRANGER_PROFILES.length];

  // Live Duo call timer & subtle stranger speaking pulse
  useEffect(() => {
    if (viewMode !== "duo") return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    const voicePulse = setInterval(() => {
      setStrangerSpeaking((prev) => !prev);
    }, 3200);
    return () => {
      clearInterval(timer);
      clearInterval(voicePulse);
    };
  }, [viewMode]);

  const handleSelectSection = (section: NavSection) => {
    if (section === "voice-rooms") {
      setRoomsModalOpen(true);
      return;
    }
    setActiveSection(section);
    setViewMode("lounge");
    if (section === "hangout") {
      setMyMicOn(false);
    } else if (section === "home") {
      setMyMicOn(true);
    }
  };

  const handleSelectSeat = (seatId: string) => {
    if (mySeatId === seatId) {
      setMySeatId(null);
    } else {
      setMySeatId(seatId);
    }
  };

  const startRandomMatch = (nextIndex?: number) => {
    setIsMatching(true);
    setProfileRevealed(false);
    setActiveIcebreaker(null);
    setTimeout(() => {
      setIsMatching(false);
      setStrangerIdx((prev) =>
        typeof nextIndex === "number" ? nextIndex : (prev + 1) % STRANGER_PROFILES.length
      );
      setElapsedSeconds(1);
      setViewMode("duo");
    }, 900);
  };

  const handleLeaveOrEnd = () => {
    if (viewMode === "duo") {
      setViewMode("lounge");
      setProfileRevealed(false);
      setActiveIcebreaker(null);
    } else {
      setMySeatId(null);
    }
  };

  const handleNext = () => {
    if (viewMode === "duo") {
      startRandomMatch();
    } else {
      const roomKeys: NavSection[] = ["home", "hangout"];
      const nextIdx = (roomKeys.indexOf(activeSection) + 1) % roomKeys.length;
      setActiveSection(roomKeys[nextIdx]);
    }
  };

  const handleSendIcebreaker = () => {
    const pick = ICEBREAKERS[Math.floor(Math.random() * ICEBREAKERS.length)];
    setActiveIcebreaker(pick);
    setTimeout(() => {
      setActiveIcebreaker((curr) => (curr === pick ? null : curr));
    }, 5000);
  };

  const toggleFullscreen = () => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-[#181330]">
      {/* Left Sidebar (Desktop) & Drawer (Mobile) */}
      <Sidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenHelp={() => setHelpOpen(true)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Interactive Stage */}
      <main className="relative flex-1 flex flex-col h-full overflow-hidden">
        {/* TOP HUD BAR */}
        <header className="absolute inset-x-0 top-3 sm:top-4 z-30 px-3 sm:px-5 flex items-center justify-between gap-2 pointer-events-none">
          {/* Left: Mobile Menu + Duo Room Banner (in Duo mode) */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2.5 rounded-2xl bg-white/80 backdrop-blur-xl border border-white text-slate-900 shadow-lg"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {viewMode === "duo" && (
              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/85 shadow-lg">
                <AudioLines className="w-4.5 h-4.5 text-indigo-600 shrink-0" />
                <div className="leading-tight">
                  <div className="text-[12px] sm:text-[13px] font-bold text-slate-900">
                    Private Duo Chat • Stranger Room #{currentStranger.roomNumber}
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-slate-600">
                    Connected with {profileRevealed ? currentStranger.displayName : "Stranger"}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Center: Welcome Pill (Lounge) or 1-on-1 Voice Chat Pill (Duo) */}
          <div className="hidden md:flex items-center pointer-events-auto">
            {viewMode === "lounge" ? (
              <div className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/85 shadow-lg">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
                  <AudioLines className="w-4.5 h-4.5" />
                </div>
                <div className="leading-tight">
                  <div className="text-[13.5px] font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{currentRoom.id === "home" ? "🎙️" : "🎧"}</span>
                    <span>
                      {currentRoom.id === "home"
                        ? `Welcome to ${currentRoom.name}!`
                        : `${currentRoom.name} • Listener Mode`}
                    </span>
                  </div>
                  <div className="text-[11.5px] font-medium text-slate-600">
                    {currentRoom.subtitle}
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setViewMode("lounge")}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white backdrop-blur-xl border border-white/85 text-slate-900 text-[12.5px] font-bold shadow-lg transition-all cursor-pointer"
                title="Switch back to Group Voice Lounge"
              >
                <MessageCircle className="w-3.5 h-3.5 text-indigo-600" />
                <span>1-on-1 Voice Chat</span>
              </button>
            )}
          </div>

          {/* Right: Notifications, Fullscreen, User Avatar + Mobile Quick Actions */}
          <div className="flex items-center gap-2 pointer-events-auto relative">
            {/* Mobile quick Report/Settings */}
            <button
              type="button"
              onClick={() => setReportOpen(true)}
              className="sm:hidden p-2.5 rounded-full bg-white/80 backdrop-blur-xl border border-white text-rose-500 shadow-lg"
              aria-label="Report"
            >
              <Flag className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="sm:hidden p-2.5 rounded-full bg-white/80 backdrop-blur-xl border border-white text-slate-800 shadow-lg"
              aria-label="Settings"
            >
              <SettingsIcon className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowNotifications((s) => !s)}
              className="relative w-10 h-10 rounded-full bg-white/80 hover:bg-white backdrop-blur-xl border border-white text-slate-800 flex items-center justify-center shadow-lg transition-all cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-rose-500" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="hidden sm:flex w-10 h-10 rounded-full bg-white/80 hover:bg-white backdrop-blur-xl border border-white text-slate-800 items-center justify-center shadow-lg transition-all cursor-pointer"
              aria-label="Toggle Fullscreen"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4.5 h-4.5" />
              ) : (
                <Maximize2 className="w-4.5 h-4.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-lg cursor-pointer"
              title="Your Profile & Audio Settings"
            >
              <AvatarGraphic style="you" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
            </button>

            {/* Notifications Popover */}
            {showNotifications && (
              <div className="absolute right-0 top-12 w-72 rounded-2xl bg-white/95 backdrop-blur-2xl border border-white shadow-2xl p-3.5 text-slate-800 z-40">
                <div className="text-xs font-bold text-slate-900 mb-2">
                  Lounge Activity
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2 rounded-xl bg-indigo-50/80">
                    <span className="font-semibold text-indigo-900">Aoi & Marcus</span> are live in{" "}
                    <strong>Stranger Lounge</strong>.
                  </div>
                  <div className="p-2 rounded-xl bg-amber-50/80">
                    <strong>2,381</strong> strangers online across 5 voice rooms.
                  </div>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* STAGE VIEW: Lounge vs Private Duo Chat */}
        {viewMode === "lounge" ? (
          <LoungeStage
            room={currentRoom}
            mySeatId={mySeatId}
            myMicOn={myMicOn}
            isMatching={isMatching}
            onSelectSeat={handleSelectSeat}
            onJoinRandom={() => startRandomMatch()}
          />
        ) : (
          <DuoChatStage
            stranger={currentStranger}
            elapsedSeconds={elapsedSeconds}
            myMicOn={myMicOn}
            strangerSpeaking={strangerSpeaking && speakerOn}
            profileRevealed={profileRevealed}
            activeIcebreaker={activeIcebreaker}
            onSendIcebreaker={handleSendIcebreaker}
            onToggleRevealProfile={() => setProfileRevealed((r) => !r)}
          />
        )}

        {/* Matchmaking Loading Overlay */}
        {isMatching && (
          <div className="absolute inset-0 z-40 bg-slate-950/60 backdrop-blur-md flex flex-col items-center justify-center text-white p-4">
            <div className="rounded-3xl bg-white/15 backdrop-blur-2xl border border-white/25 px-8 py-6 flex flex-col items-center text-center shadow-2xl">
              <Loader2 className="w-10 h-10 text-amber-300 animate-spin mb-3" />
              <div className="text-base font-bold">Finding a Stranger...</div>
              <p className="text-xs text-white/80 mt-1">
                Matching mutual interests in Safe Space
              </p>
            </div>
          </div>
        )}

        {/* Bottom Control Dock */}
        <ControlDock
          mode={viewMode}
          onlineCount={currentRoom.onlineCount}
          myMicOn={myMicOn}
          speakerOn={speakerOn}
          onToggleMic={() => setMyMicOn((m) => !m)}
          onToggleSpeaker={() => setSpeakerOn((s) => !s)}
          onLeaveOrEnd={handleLeaveOrEnd}
          onNext={handleNext}
          onOpenReport={() => setReportOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      </main>

      {/* Modals */}
      <SettingsModal
        open={settingsOpen}
        settings={audioSettings}
        onUpdate={setAudioSettings}
        onClose={() => setSettingsOpen(false)}
      />
      <ReportModal open={reportOpen} onClose={() => setReportOpen(false)} />
      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
      <VoiceRoomsDirectoryModal
        open={roomsModalOpen}
        onSelectRoom={handleSelectSection}
        onStartDuo={() => startRandomMatch()}
        onClose={() => setRoomsModalOpen(false)}
      />
    </div>
  );
}
