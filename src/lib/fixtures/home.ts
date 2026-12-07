// Placeholder data for the home page, taken from the archived sound.xyz home
// (2023-07-01). Colour blocks stand in for cover art until real data is wired in.

export type Movement = "up" | "down" | "same";

export type ViralSound = {
  rank: number;
  artist: string;
  title: string;
  meta: string;
  movement: Movement;
  color: string;
};

export type DropCard = { title: string; meta: string; color: string };

export const NOW_PLAYING = {
  title: "we'll die in california",
  artist: "X Li",
  color: "#1E4D2B",
  elapsed: "1:12",
  duration: "3:06",
  progress: 38,
};

export const FEATURED = {
  title: "we'll die in california",
  artist: "X Li",
  mints: "1.8K Mints",
  minted: "37% Minted",
  coverColor: "#2D5E3A",
  othersMinted: 705,
  topCollectors: [
    { rank: 1, name: "Harshith.eth", editions: 91, color: "#C0634B" },
    { rank: 2, name: "Gaurang Desai", editions: 85, color: "#E8B931" },
    { rank: 3, name: "LM foundation", editions: 60, color: "#7A5BA6" },
    { rank: 4, name: "X Li", editions: 30, color: "#DADADA" },
    { rank: 5, name: "char2046", editions: 30, color: "#B5763A" },
  ],
};

export const UPCOMING = [
  { title: "Gold Chain", artist: "Haleek Maul", in: "2d", color: "#5B4A6E" },
  { title: "Night Drive", artist: "Daniel Allan", in: "5d", color: "#1F4E79" },
  { title: "HONEY", artist: "Pete Rango", in: "6d", color: "#A0522D" },
];

export const VIRAL_SOUNDS: ViralSound[] = [
  { rank: 1, artist: "NOISE", title: "Reo Cragun - what it's like to lose", meta: "24,398 mints", movement: "same", color: "#30AEAD" },
  { rank: 2, artist: "krp", title: "Memories x Daisies Mashup", meta: "10,362 mints", movement: "same", color: "#E85C40" },
  { rank: 3, artist: "X Li", title: "we'll die in california", meta: "1,835 mints • 37% minted", movement: "up", color: "#2D5E3A" },
  { rank: 4, artist: "Optimism Collective", title: "V Buterin", meta: "731,992 mints", movement: "down", color: "#C8312B" },
  { rank: 5, artist: "Mija", title: "5AM IN PARIS", meta: "344 mints • Ends in 3d", movement: "same", color: "#6B5A4E" },
  { rank: 6, artist: "Mija", title: "I Hope to Cure Myself of You", meta: "210 mints", movement: "same", color: "#8B6F4E" },
  { rank: 7, artist: "Sammy Arriaga", title: "Take My Phone (Stripped)", meta: "92 mints", movement: "up", color: "#3D3D3D" },
  { rank: 8, artist: "oshi", title: "Childhood", meta: "2,104 mints", movement: "down", color: "#5B4A6E" },
  { rank: 9, artist: "Pete Rango", title: "Breakdown", meta: "980 mints", movement: "up", color: "#A0522D" },
  { rank: 10, artist: "Daniel Allan", title: "Night Drive", meta: "640 mints", movement: "up", color: "#1F4E79" },
];

export const DROP_ROWS: { title: string; cards: DropCard[] }[] = [
  {
    title: "Upcoming Drops",
    cards: [
      { title: "Gold Chain", meta: "Haleek Maul · in 2d 4h", color: "#7C3AED" },
      { title: "Night Drive", meta: "Daniel Allan · in 5d", color: "#0E7490" },
      { title: "HONEY", meta: "Pete Rango · in 6d", color: "#B45309" },
      { title: "Moonlight", meta: "oshi · in 8d", color: "#3D3D3D" },
      { title: "Glow", meta: "Mija · in 9d", color: "#8B6F4E" },
    ],
  },
  {
    title: "Freshly Minted by Top Collectors",
    cards: [
      { title: "Childhood", meta: "oshi · 2,104 mints", color: "#404040" },
      { title: "Breakdown", meta: "Pete Rango · 980 mints", color: "#1E4D2B" },
      { title: "V Buterin", meta: "Optimism · 731,992 mints", color: "#EB5CBB" },
      { title: "5AM IN PARIS", meta: "Mija · 344 mints", color: "#6B5A4E" },
      { title: "Memories x Daisies Mashup", meta: "krp · 10,362 mints", color: "#E85C40" },
    ],
  },
];
