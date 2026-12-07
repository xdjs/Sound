// Placeholder data for the artist page, taken from the archived sound.xyz artist
// profile (2023). Colour blocks stand in for the avatar and cover art.

export type Release = {
  title: string;
  date: string;
  edition: string;
  soldOut: boolean;
  color: string;
  desktopOnly?: boolean;
};

export type ArtistCollector = { rank: number; name: string; sounds: number; color: string; desktopOnly?: boolean };

export type Social = { label: string; short: string };

export const BELL_ICON = "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4";

export const ARTIST = {
  name: "oshi",
  address: "0x4d1…b6d2",
  avatarColor: "#B45309",
  sounds: 17,
  collectors: 263,
  bio: "i'm oshi, i like to make things",
};

export const SOCIALS: Social[] = [
  { label: "Spotify", short: "Sp" },
  { label: "X", short: "X" },
  { label: "Instagram", short: "IG" },
];

export const RELEASE_TABS = ["Releases", "Appears on", "Activity"];

export const RELEASES: Release[] = [
  { title: "Childhood", date: "Dec 2021", edition: "25 of 25", soldOut: true, color: "#30AEAD" },
  { title: "Turn Up", date: "Mar 2022", edition: "50 of 50", soldOut: true, color: "#E85C40" },
  { title: "Sunny", date: "Jul 2022", edition: "100 of 100", soldOut: true, color: "#605DEC", desktopOnly: true },
  { title: "Rewind", date: "Jan 2023", edition: "77 minted", soldOut: false, color: "#EB5CBB" },
  { title: "Moonlight", date: "Apr 2023", edition: "140 minted", soldOut: false, color: "#059669", desktopOnly: true },
  { title: "Glow", date: "May 2023", edition: "61 minted", soldOut: false, color: "#404040" },
];

export const ARTIST_COLLECTORS: ArtistCollector[] = [
  { rank: 1, name: "Harshith.eth", sounds: 14, color: "#605DEC" },
  { rank: 2, name: "cooopahtroopa", sounds: 12, color: "#EB5CBB" },
  { rank: 3, name: "Gaurang Desai", sounds: 11, color: "#059669" },
  { rank: 4, name: "nina.eth", sounds: 9, color: "#404040" },
  { rank: 5, name: "jesse.xyz", sounds: 8, color: "#30AEAD" },
  { rank: 6, name: "reo", sounds: 8, color: "#E85C40", desktopOnly: true },
];
