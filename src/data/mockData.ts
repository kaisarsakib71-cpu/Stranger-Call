import { LoungeSeat, RoomPreset, StrangerProfile } from "@/types/lounge";

export const DEFAULT_LOUNGE_SEATS: LoungeSeat[] = [
  // Top-right beanbags
  {
    id: "bean-1",
    zone: "top-beanbags",
    x: 54.5,
    y: 26,
    occupant: {
      id: "u-aqua",
      name: "Mina",
      avatar: "anime-girl-blue",
      isSpeaking: false,
      isMuted: true,
    },
  },
  {
    id: "bean-2",
    zone: "top-beanbags",
    x: 60.5,
    y: 23,
    occupant: {
      id: "u-pepe",
      name: "Froggo",
      avatar: "pepe-chill",
      isSpeaking: false,
      isMuted: true,
    },
  },
  {
    id: "bean-3",
    zone: "top-beanbags",
    x: 67.5,
    y: 27,
    occupant: {
      id: "u-brown",
      name: "Hana",
      avatar: "anime-girl-brown",
      isSpeaking: false,
      isMuted: true,
    },
  },
  {
    id: "bean-4",
    zone: "top-beanbags",
    x: 73.5,
    y: 30,
    occupant: {
      id: "u-dark",
      name: "Yuki",
      avatar: "anime-girl-dark",
      isSpeaking: false,
      isMuted: true,
    },
  },

  // Center circular sofa
  {
    id: "sofa-1",
    zone: "center-sofa",
    x: 38.5,
    y: 46,
    occupant: {
      id: "u-silver",
      name: "Kaito",
      avatar: "anime-boy-silver",
      isSpeaking: false,
      isMuted: true,
    },
  },
  {
    id: "sofa-2",
    zone: "center-sofa",
    x: 45,
    y: 40,
    occupant: {
      id: "u-ribbon",
      name: "Aoi",
      avatar: "anime-girl-ribbon",
      isSpeaking: true,
      isMuted: false,
    },
  },
  {
    id: "sofa-3",
    zone: "center-sofa",
    x: 53.5,
    y: 39.5,
    occupant: {
      id: "u-bro",
      name: "Marcus",
      avatar: "glasses-bro",
      isSpeaking: true,
      isMuted: false,
    },
  },
  {
    id: "sofa-4",
    zone: "center-sofa",
    x: 59.5,
    y: 44,
    occupant: {
      id: "u-husky",
      name: "Rex",
      avatar: "husky",
      isSpeaking: true,
      isMuted: false,
    },
  },
  {
    id: "sofa-5",
    zone: "center-sofa",
    x: 61,
    y: 55.5,
    occupant: {
      id: "u-penguin",
      name: "Pingu",
      avatar: "penguin",
      isSpeaking: false,
      isMuted: true,
    },
  },
  {
    id: "sofa-6",
    zone: "center-sofa",
    x: 39.5,
    y: 58.5,
    occupant: {
      id: "u-dev",
      name: "Arjun",
      avatar: "gamer-boy",
      isSpeaking: false,
      isMuted: true,
    },
  },

  // Bottom-left blue sofa
  {
    id: "left-1",
    zone: "left-sofa",
    x: 17.5,
    y: 69,
    occupant: {
      id: "u-sakura",
      name: "Sora",
      avatar: "anime-girl-dark",
      isSpeaking: false,
      isMuted: true,
    },
  },
  {
    id: "left-2",
    zone: "left-sofa",
    x: 24.5,
    y: 65,
    occupant: {
      id: "u-pink",
      name: "Momo",
      avatar: "pink-anime",
      isSpeaking: false,
      isMuted: true,
    },
  },

  // Bottom-right pink rug beanbags
  {
    id: "right-1",
    zone: "right-beanbags",
    x: 75,
    y: 68,
    occupant: {
      id: "u-ren",
      name: "Ren",
      avatar: "you",
      isSpeaking: true,
      isMuted: false,
    },
  },
  {
    id: "right-2",
    zone: "right-beanbags",
    x: 84,
    y: 70.5,
    occupant: null, // Empty seat ready to join!
  },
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
    seats: DEFAULT_LOUNGE_SEATS.map((s, idx) =>
      idx % 3 === 0 ? { ...s, occupant: null } : s
    ),
  },
  "anime-vibes": {
    id: "anime-vibes",
    name: "Anime Vibes",
    subtitle: "Discuss seasonal anime, OSTs & manga theories",
    onlineCount: 894,
    ambientTag: "Anime • Music",
    seats: DEFAULT_LOUNGE_SEATS.map((s, idx) =>
      idx === 4 || idx === 13 ? { ...s, occupant: null } : s
    ),
  },
  "gaming-room": {
    id: "gaming-room",
    name: "Gaming Room",
    subtitle: "Find duo partners, squad up & talk games",
    onlineCount: 518,
    ambientTag: "Co-op • Esports",
    seats: DEFAULT_LOUNGE_SEATS.map((s, idx) =>
      idx === 1 || idx === 10 || idx === 13 ? { ...s, occupant: null } : s
    ),
  },
  hangout: {
    id: "hangout",
    name: "Hangout",
    subtitle: "Open mic hangout — talk about anything!",
    onlineCount: 327,
    ambientTag: "Open Mic",
    seats: DEFAULT_LOUNGE_SEATS.map((s, idx) =>
      idx === 2 || idx === 13 ? { ...s, occupant: null } : s
    ),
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
