import { LoungeSeat, RoomPreset, StrangerProfile } from "@/types/lounge";

export const DEFAULT_LOUNGE_SEATS: LoungeSeat[] = [
  // Top-right beanbags
  { id: "bean-1", zone: "top-beanbags", x: 54.5, y: 26, occupant: null },
  { id: "bean-2", zone: "top-beanbags", x: 60.5, y: 23, occupant: null },
  { id: "bean-3", zone: "top-beanbags", x: 67.5, y: 27, occupant: null },
  { id: "bean-4", zone: "top-beanbags", x: 73.5, y: 30, occupant: null },

  // Center circular sofa
  { id: "sofa-1", zone: "center-sofa", x: 38.5, y: 46, occupant: null },
  { id: "sofa-2", zone: "center-sofa", x: 45, y: 40, occupant: null },
  { id: "sofa-3", zone: "center-sofa", x: 53.5, y: 39.5, occupant: null },
  { id: "sofa-4", zone: "center-sofa", x: 59.5, y: 44, occupant: null },
  { id: "sofa-5", zone: "center-sofa", x: 61, y: 55.5, occupant: null },
  { id: "sofa-6", zone: "center-sofa", x: 39.5, y: 58.5, occupant: null },

  // Bottom-left blue sofa
  { id: "left-1", zone: "left-sofa", x: 17.5, y: 69, occupant: null },
  { id: "left-2", zone: "left-sofa", x: 24.5, y: 65, occupant: null },

  // Bottom-right pink rug beanbags
  { id: "right-1", zone: "right-beanbags", x: 75, y: 68, occupant: null },
  { id: "right-2", zone: "right-beanbags", x: 84, y: 70.5, occupant: null },
];

export const ROOM_PRESETS: Record<string, RoomPreset> = {
  home: {
    id: "home",
    name: "Stranger Lounge",
    subtitle: "Find your stranger and enjoy a voice chat...",
    onlineCount: 2381,
    ambientTag: "Main Lobby",
    seats: DEFAULT_LOUNGE_SEATS,
  },
  "chill-zone": {
    id: "chill-zone",
    name: "Chill Zone",
    subtitle: "Lo-fi beats, late-night talks & cozy vibes",
    onlineCount: 642,
    ambientTag: "Lo-Fi • Relaxed",
    seats: DEFAULT_LOUNGE_SEATS,
  },
  "anime-vibes": {
    id: "anime-vibes",
    name: "Anime Vibes",
    subtitle: "Discuss seasonal anime, OSTs & manga theories",
    onlineCount: 894,
    ambientTag: "Anime • Music",
    seats: DEFAULT_LOUNGE_SEATS,
  },
  "gaming-room": {
    id: "gaming-room",
    name: "Gaming Room",
    subtitle: "Find duo partners, squad up & talk games",
    onlineCount: 518,
    ambientTag: "Co-op • Esports",
    seats: DEFAULT_LOUNGE_SEATS,
  },
  hangout: {
    id: "hangout",
    name: "Hangout",
    subtitle: "Open mic hangout — talk about anything!",
    onlineCount: 327,
    ambientTag: "Open Mic",
    seats: DEFAULT_LOUNGE_SEATS,
  },
};

export const STRANGER_PROFILES: StrangerProfile[] = [
  {
    id: "stranger-402",
    roomNumber: 402,
    displayName: "Hana",
    handle: "@hana_melody",
    avatar: "anime-girl-dark",
    mutualInterests: ["Anime", "Gaming", "Music"],
    bio: "Late-night lo-fi listener, Valorant casual & Studio Ghibli fan.",
    country: "Tokyo, JP",
  },
  {
    id: "stranger-718",
    roomNumber: 718,
    displayName: "Kaito",
    handle: "@kaito_beats",
    avatar: "anime-boy-silver",
    mutualInterests: ["Music", "Tech", "Movies"],
    bio: "Building indie games and collecting mechanical keyboards.",
    country: "Seoul, KR",
  },
  {
    id: "stranger-109",
    roomNumber: 109,
    displayName: "Momo",
    handle: "@momo_chan",
    avatar: "pink-anime",
    mutualInterests: ["Anime", "Art", "Chill"],
    bio: "Digital illustrator who loves cozy voice lounges and matcha.",
    country: "Toronto, CA",
  },
  {
    id: "stranger-885",
    roomNumber: 885,
    displayName: "Arjun",
    handle: "@arjun_dev",
    avatar: "glasses-bro",
    mutualInterests: ["Gaming", "Coding", "Podcasts"],
    bio: "Full-stack dev taking a break with random voice chats.",
    country: "Dhaka, BD",
  },
];

export const ICEBREAKERS: string[] = [
  "What's a song or anime OST you can listen to on repeat?",
  "If you could teleport to any city right now, where would you go?",
  "What game or show are you currently hooked on?",
  "Night owl or early bird — what's your favorite time to hang out?",
  "Share one random fun fact or unpopular opinion!",
];
