// Placeholder data for the collector profile, based on the archived sound.xyz collector page (2023).

export type Shelf = { title: string; sounds: number; colors: [string, string, string, string] };
export type BackedArtist = { name: string; collected: number; color: string };
export type Activity = { title: string; when: string; color: string };

export const COLLECTOR = {
  name: "MadeInTheFuture",
  address: "0xddb…eeda",
  joined: "Jan 2023",
  rank: 46,
  stats: [
    { value: 41, label: "Followers" },
    { value: 305, label: "Collected" },
    { value: 45, label: "Artists backed" },
  ],
};

export const FEATURED_SOUND = {
  title: "what it's like to lose",
  artist: "Reo Cragun",
  edition: 12,
  editions: "24,398",
  color: "#30AEAD",
};

export const SHELVES: Shelf[] = [
  { title: "Golden Eggs", sounds: 6, colors: ["#30AEAD", "#E85C40", "#605DEC", "#EB5CBB"] },
  { title: "Hip-hop", sounds: 41, colors: ["#E85C40", "#605DEC", "#EB5CBB", "#059669"] },
  { title: "Late night", sounds: 18, colors: ["#605DEC", "#EB5CBB", "#059669", "#404040"] },
  { title: "First editions", sounds: 27, colors: ["#EB5CBB", "#059669", "#404040", "#B45309"] },
];

export const ARTISTS_BACKED: BackedArtist[] = [
  { name: "oshi", collected: 14, color: "#EB5CBB" },
  { name: "X Li", collected: 9, color: "#059669" },
  { name: "Reo Cragun", collected: 7, color: "#404040" },
  { name: "Pete Rango", collected: 5, color: "#B45309" },
];

export const RECENT_ACTIVITY: Activity[] = [
  { title: "we'll die in california", when: "2h", color: "#E85C40" },
  { title: "5AM IN PARIS", when: "1d", color: "#605DEC" },
  { title: "Childhood", when: "3d", color: "#EB5CBB" },
  { title: "V Buterin", when: "6d", color: "#059669" },
];
