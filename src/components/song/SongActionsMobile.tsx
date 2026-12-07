import Icon from "@/components/shell/Icon";
import { SONG_ICONS } from "@/lib/fixtures/song";

const ROUND = "flex size-8 flex-none items-center justify-center rounded-full";

// Mobile: 32 px round heart, share and dots, with the play button pushed right.
export default function SongActionsMobile() {
  return (
    <div className="flex items-center gap-2.5 md:hidden">
      <button aria-label="Like" className={ROUND}>
        <Icon d={SONG_ICONS.heartMobile} size={20} stroke="#737373" strokeWidth={2.2} />
      </button>
      <button aria-label="Share" className={ROUND}>
        <Icon d={SONG_ICONS.shareMobile} size={20} stroke="#737373" strokeWidth={2.2} />
      </button>
      <button aria-label="More" className={ROUND}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#737373" aria-hidden="true">
          <circle cx="5" cy="12" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="19" cy="12" r="2" />
        </svg>
      </button>
      <span className="flex-1" />
      <button
        aria-label="Play"
        className="flex size-12 flex-none items-center justify-center rounded-md bg-[#262626]"
      >
        <svg width="15" height="20" viewBox="0 0 15 20" aria-hidden="true">
          <path
            d="M2.9 1.5C1.9.9.5 1.6.5 2.8v14.4c0 1.2 1.4 1.9 2.4 1.3l11-7.2c.9-.6.9-2 0-2.6z"
            fill="#FFF"
          />
        </svg>
      </button>
    </div>
  );
}
