// Placeholder data for the song page, taken from the archived sound.xyz release page for
// "we'll die in california" (2023-06). Colour blocks stand in for cover art and avatars.

export type CountdownCell = { value: string; unit: string };
export type Reward = { title: string; body: string; status: string };
export type ContractRow = { label: string; value: string };

export const SONG = {
  title: "we'll die in california",
  artist: "X Li",
  followers: "617 followers",
  duration: "3m 6s",
  durationShort: "3:06",
  coverColor: "#2D5E3A",
};

export const RELEASE_PARTY = {
  label: "Release party begins in 0 days, 20 hours, 50 minutes, 45 seconds",
  countdown: [
    { value: "00", unit: "days" },
    { value: "20", unit: "hrs" },
    { value: "50", unit: "min" },
    { value: "45", unit: "sec" },
  ] satisfies CountdownCell[],
};

// Bar heights in px: 300 for the desktop hero, 110 for the mobile card.
export const WAVEFORM = Array.from({ length: 300 }, (_, i) =>
  6 + Math.round(Math.abs(Math.sin(i * 0.23) * 26 + Math.sin(i * 1.9) * 12)),
);
export const WAVEFORM_MOBILE = Array.from({ length: 110 }, (_, i) =>
  8 + Math.round(Math.abs(Math.sin(i * 0.31) * 30 + Math.sin(i * 1.6) * 12)),
);

// Desktop shows the opening and the credits; mobile shows the full description.
export const DESCRIPTION = [
  `Returning to the spotlight, Los Angeles-based alternative artist X Li presents his second NFT track, "we'll die in california," from his ongoing project "california love stories."`,
  `As with the previous release, "we'll die in california" will be available as an NFT. Those who collect at least one edition of every song from this project will have the exclusive opportunity to claim a physical vinyl copy of "California Love Stories."`,
  "Alternative Credit: Julian Roy\nArtwork handcrafted by Farrah Fisher.",
];

export const DESCRIPTION_FULL = [
  `Returning to the spotlight, Los Angeles-based alternative artist X Li presents his second NFT track, "we'll die in california," from his ongoing project "california love stories." Recognized as one of the best-selling NFT music artists and praised for his debut NFT track's unprecedented success on the Billboard Music NFT and Viral Sounds charts, X Li continues his musical journey in the web3 space.`,
  `"we'll die in california" is an alternative rock piece that dives into the echoes of a shattered relationship in Los Angeles. The track encapsulates the desire to escape from a city that's become synonymous with heartbreak and disillusionment.`,
  `The production team behind this track comprises industry veterans. Platinum record producer James Chul Rim, celebrated for his work on over 4 billion streams and the TikTok chart-topping single "Wait a Minute!" has lent his talents to the project.`,
];

export const REWARDS: Reward[] = [
  { title: "Golden Egg", body: "The egg is only revealed after the song sells out. The winner receives a unique 1/1 NFT chosen by the artist.", status: "Not Revealed" },
  { title: "Audio Download", body: "Anyone who collects your release can download the uncompressed lossless audio file for this song.", status: "Download" },
  { title: "Comment Wall", body: "Make a public comment on the song. Your comment is replaceable by the new owner if the edition sells.", status: "Owners only" },
];

export const REWARDS_MOBILE: Reward[] = [
  { title: "Golden Egg", body: "Revealed at sell-out; the winning edition becomes a 1/1.", status: "Not revealed" },
  { title: "Audio download", body: "Uncompressed file for collectors.", status: "Download" },
  { title: "Comment wall", body: "Pin a comment to a moment in the song.", status: "Owners only" },
];

export const CONTRACT: ContractRow[] = [
  { label: "RELEASE DATE", value: "June 29, 2023" },
  { label: "SONG CONTRACT ADDRESS", value: "0x8784…094760" },
  { label: "BLOCKCHAIN", value: "Optimism" },
  { label: "TOKEN STANDARD", value: "ERC-721" },
  { label: "RESALE ROYALTY", value: "10%" },
];

export const CONTRACT_MOBILE: ContractRow[] = [
  { label: "RELEASE DATE", value: "Jun 29, 2023" },
  { label: "CONTRACT", value: "0x8784…094760" },
  { label: "CHAIN", value: "Optimism" },
  { label: "STANDARD", value: "ERC-721" },
  { label: "RESALE ROYALTY", value: "10%" },
];

export const COLLECT = { opens: "COLLECT · OPENS JUN 29", price: "0.01 ETH", editions: "0 / 5,000" };

// Line icons (24×24 viewBox) used only on the song page.
export const SONG_ICONS = {
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  share: "M12 15V3M7 8l5-5 5 5M5 14v6h14v-6",
  shareMobile: "M12 15.5V3.5M7.5 8L12 3.5 16.5 8M4 14v3.5A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V14",
  heartMobile:
    "M12 20.5l-1.3-1.2C5.9 15 3 12.3 3 8.9 3 6.2 5.1 4 7.8 4c1.6 0 3.1.8 4.2 2 1.1-1.2 2.6-2 4.2-2C18.9 4 21 6.2 21 8.9c0 3.4-2.9 6.1-7.7 10.4z",
};
