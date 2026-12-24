"use client";

import React, { useState } from "react";
import {
  X,
  Sliders,
  ShieldAlert,
  HelpCircle,
  CheckCircle2,
  Volume2,
  Users,
  ArrowRight,
} from "lucide-react";
import { AudioSettings, NavSection } from "@/types/lounge";
import { ROOM_PRESETS } from "@/data/mockData";

interface SettingsModalProps {
  open: boolean;
  settings: AudioSettings;
  onUpdate: (next: AudioSettings) => void;
  onClose: () => void;
}

export function SettingsModal({
  open,
  settings,
  onUpdate,
  onClose,
}: SettingsModalProps) {
  if (!open) return null;

  const toggle = (key: keyof AudioSettings) => {
    if (typeof settings[key] === "boolean") {
      onUpdate({ ...settings, [key]: !settings[key] });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white/95 backdrop-blur-2xl border border-white shadow-2xl p-6 text-slate-900">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Sliders className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="font-bold text-base">Audio & Lounge Settings</h3>
              <p className="text-xs text-slate-500">Customize your voice & safety preferences</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {(
            [
              ["noiseSuppression", "AI Noise Suppression", "Filter background keyboard & fan noise"],
              ["echoCancellation", "Echo Cancellation", "Prevent speaker feedback during calls"],
              ["spatialAudio", "3D Spatial Lounge Audio", "Hear seats around the room with depth"],
              ["safeSpaceFilter", "Safe Space Auto-Moderation", "Mute & flag toxic speech automatically"],
            ] as const
          ).map(([key, title, desc]) => (
            <div
              key={key}
              className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100"
            >
              <div>
                <div className="text-sm font-semibold text-slate-900">{title}</div>
                <div className="text-xs text-slate-500">{desc}</div>
              </div>
              <button
                type="button"
                onClick={() => toggle(key)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
                  settings[key] ? "bg-indigo-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    settings[key] ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          ))}

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-2.5">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Mic Input Gain</span>
                <span>{settings.inputVolume}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={settings.inputVolume}
                onChange={(e) =>
                  onUpdate({ ...settings, inputVolume: Number(e.target.value) })
                }
                className="w-full accent-indigo-600"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Speaker Output</span>
                <span>{settings.outputVolume}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={settings.outputVolume}
                onChange={(e) =>
                  onUpdate({ ...settings, outputVolume: Number(e.target.value) })
                }
                className="w-full accent-indigo-600"
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm cursor-pointer"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
}

interface ReportModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReportModal({ open, onClose }: ReportModalProps) {
  const [reason, setReason] = useState("Harassment or hate speech");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white/95 backdrop-blur-2xl border border-white shadow-2xl p-6 text-slate-900">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <ShieldAlert className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="font-bold text-base">Report & Safe Space</h3>
              <p className="text-xs text-slate-500">Keep Stranger Lounge welcoming</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
            <p className="font-bold text-slate-900">Report Submitted</p>
            <p className="text-xs text-slate-500 mt-1">
              Thank you for helping keep our voice community safe.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            {[
              "Harassment or hate speech",
              "Spam, bots, or loud mic abuse",
              "Inappropriate or NSFW audio",
              "Underage or impersonation",
            ].map((item) => (
              <label
                key={item}
                className={`flex items-center gap-3 p-3 rounded-2xl border cursor-pointer transition-colors ${
                  reason === item
                    ? "bg-rose-50 border-rose-200 text-rose-900"
                    : "bg-slate-50 border-slate-100 text-slate-700"
                }`}
              >
                <input
                  type="radio"
                  name="report-reason"
                  checked={reason === item}
                  onChange={() => setReason(item)}
                  className="accent-rose-600"
                />
                <span className="text-sm font-medium">{item}</span>
              </label>
            ))}

            <button
              type="submit"
              className="mt-2 w-full py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm cursor-pointer"
            >
              Submit Report & Block
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface HelpModalProps {
  open: boolean;
  onClose: () => void;
}

export function HelpModal({ open, onClose }: HelpModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white/95 backdrop-blur-2xl border border-white shadow-2xl p-6 text-slate-900">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <HelpCircle className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="font-bold text-base">How Stranger Lounge Works</h3>
              <p className="text-xs text-slate-500">Quick guide & safety rules</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ul className="space-y-2.5 text-sm text-slate-700">
          <li className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <strong className="text-slate-900">1. Group Voice Rooms:</strong> Pick any room from the sidebar and click an empty seat (or your seat) to hop in and speak.
          </li>
          <li className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <strong className="text-slate-900">2. 1-on-1 Duo Chat:</strong> Hit <strong>Join Random</strong> to match instantly with a stranger who shares your interests.
          </li>
          <li className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <strong className="text-slate-900">3. Safe Space:</strong> Profiles stay private until both sides click <strong>Reveal Profile</strong>. You can skip or report anytime.
          </li>
        </ul>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full py-2.5 rounded-2xl bg-slate-900 text-white font-semibold text-sm cursor-pointer"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}

interface VoiceRoomsModalProps {
  open: boolean;
  onSelectRoom: (section: NavSection) => void;
  onStartDuo: () => void;
  onClose: () => void;
}

export function VoiceRoomsDirectoryModal({
  open,
  onSelectRoom,
  onStartDuo,
  onClose,
}: VoiceRoomsModalProps) {
  if (!open) return null;

  const rooms = Object.values(ROOM_PRESETS);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-3xl bg-white/95 backdrop-blur-2xl border border-white shadow-2xl p-6 text-slate-900 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Volume2 className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="font-bold text-base">Live Voice Rooms</h3>
              <p className="text-xs text-slate-500">Choose a themed lounge or start a 1-on-1 duo call</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {rooms.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => {
                onSelectRoom(room.id);
                onClose();
              }}
              className="text-left p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-indigo-50/60 hover:from-amber-50 hover:to-rose-50 border border-slate-200/80 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                  {room.ambientTag}
                </span>
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <Users className="w-3.5 h-3.5" />
                  {room.onlineCount}
                </span>
              </div>
              <div className="mt-2 font-bold text-slate-900 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <span>{room.id === "home" ? "🎙️" : "🎧"}</span>
                  <span>{room.name}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{room.subtitle}</p>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onStartDuo();
          }}
          className="mt-4 w-full py-3 rounded-2xl bg-gradient-to-r from-[#ffa45b] via-[#ffbe76] to-[#f3a6c8] text-slate-900 font-bold text-sm shadow-md cursor-pointer"
        >
          Or Match 1-on-1 with a Random Stranger
        </button>
      </div>
    </div>
  );
}
