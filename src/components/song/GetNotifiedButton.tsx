import { SONG_ICONS } from "@/lib/fixtures/song";

// Outlined bell on mobile, solid bell on desktop.
export default function GetNotifiedButton() {
  return (
    <button className="font-title flex h-11 items-center gap-2 rounded-md bg-white px-[18px] text-sm font-medium text-[#262626] md:h-10 md:px-4 md:text-ink">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="fill-none stroke-[#262626] stroke-2 md:fill-ink md:stroke-none"
      >
        <path d={SONG_ICONS.bell} />
      </svg>
      Get Notified
    </button>
  );
}
