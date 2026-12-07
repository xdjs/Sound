// Placeholder data for the charts page, taken from the archived sound.xyz charts
// (2023). Colour blocks stand in for cover art until real data is wired in.

export type ChartEntry = {
  rank: number;
  genre: string;
  title: string;
  artist: string;
  mints: string;
  status: string;
  /** Rank change since last period: "▲ 2", "▼ 1", "–" or "New". */
  move: string;
  color: string;
};

export type ChartKind = { label: string; d: string };

export const CHART_KINDS: ChartKind[] = [
  { label: "sounds", d: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" },
  { label: "artists", d: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c.8-3.8 3.5-6 7-6s4.6 1 5.5 2.5M19 9v7M19 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" },
  { label: "collectors", d: "M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v6H5a1 1 0 0 1-1-1zM20 15h-3v6h2a1 1 0 0 0 1-1z" },
  { label: "curators", d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8.5 17c.7-1.6 2-2.5 3.5-2.5s2.8.9 3.5 2.5" },
];

export const TIME_RANGES = ["7d", "30d", "All Time"] as const;

export const SHARE_ICON =
  "M12 15.5V3.5M7.5 8L12 3.5 16.5 8M4 14v3.5A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V14";

export const CHEVRON_DOWN_ICON = "M6 9l6 6 6-6";

export const COLLECTOR_COLORS = ["#E85C40", "#605DEC", "#059669"];

export const CHART_ENTRIES: ChartEntry[] = [
  { rank: 1, genre: "Noise", title: "what it's like to lose", artist: "Reo Cragun", mints: "24,398", status: "Ends in 17h", move: "▲ 2", color: "#30AEAD" },
  { rank: 2, genre: "krp", title: "Memories x Daisies", artist: "krp", mints: "10,362", status: "Ends in 1d", move: "▼ 1", color: "#E85C40" },
  { rank: 3, genre: "Alternative", title: "we'll die in california", artist: "X Li", mints: "1,835", status: "37% minted", move: "▲ 4", color: "#605DEC" },
  { rank: 4, genre: "Optimism", title: "V Buterin", artist: "Optimism Collective", mints: "731,992", status: "Open", move: "–", color: "#EB5CBB" },
  { rank: 5, genre: "Pop", title: "5AM IN PARIS", artist: "Mija", mints: "344", status: "Ends in 3d", move: "New", color: "#059669" },
  { rank: 6, genre: "Hip-hop", title: "Childhood", artist: "oshi", mints: "2,104", status: "Sold out", move: "▼ 3", color: "#404040" },
  { rank: 7, genre: "Pop", title: "Breakdown", artist: "Pete Rango", mints: "980", status: "Ends in 17h", move: "▲ 1", color: "#B45309" },
  { rank: 8, genre: "Pop", title: "HONEY", artist: "Pete Rango", mints: "612", status: "Open", move: "–", color: "#7C3AED" },
  { rank: 9, genre: "Electronic", title: "Night Drive", artist: "Daniel Allan", mints: "455", status: "Open", move: "New", color: "#0E7490" },
  { rank: 10, genre: "Hip-hop", title: "Gold Chain", artist: "Haleek Maul", mints: "301", status: "Ends in 2d", move: "▼ 2", color: "#1E4D2B" },
];
