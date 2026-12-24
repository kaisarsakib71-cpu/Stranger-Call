export type NavSection =
  | "home"
  | "voice-rooms"
  | "chill-zone"
  | "anime-vibes"
  | "gaming-room"
  | "hangout";

export type ViewMode = "lounge" | "duo";

export type AvatarStyle =
  | "anime-girl-blue"
  | "pepe-chill"
  | "anime-girl-brown"
  | "anime-girl-dark"
  | "anime-boy-silver"
  | "anime-girl-ribbon"
  | "glasses-bro"
  | "husky"
  | "penguin"
  | "gamer-boy"
  | "pink-anime"
  | "cat-noir"
  | "you";

export interface LoungeSeat {
  id: string;
  zone: "top-beanbags" | "center-sofa" | "left-sofa" | "right-beanbags";
  /** Percentage coordinates on the PC isometric canvas */
  x: number;
  y: number;
  occupant: {
    id: string;
    name: string;
    avatar: AvatarStyle;
    isSpeaking: boolean;
    isMuted: boolean;
    badge?: string;
  } | null;
}

export interface RoomPreset {
  id: NavSection;
  name: string;
  subtitle: string;
  onlineCount: number;
  ambientTag: string;
  seats: LoungeSeat[];
}

export interface StrangerProfile {
  id: string;
  roomNumber: number;
  displayName: string;
  handle: string;
  avatar: AvatarStyle;
  mutualInterests: string[];
  bio: string;
  country: string;
}

export interface AudioSettings {
  noiseSuppression: boolean;
  echoCancellation: boolean;
  spatialAudio: boolean;
  safeSpaceFilter: boolean;
  inputVolume: number;
  outputVolume: number;
}
