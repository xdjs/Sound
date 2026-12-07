import { FEATURED_SOUND } from "@/lib/fixtures/collector";
import { ROUTES } from "@/lib/routes";

// The collector's pinned sound.
export default function FeaturedSound() {
  const s = FEATURED_SOUND;
  return (
    <section
      aria-label="Featured"
      className="flex items-center gap-3.5 rounded-2xl bg-base-900 p-3.5 text-[#F5F5F5] md:flex-wrap md:gap-5 md:p-5"
    >
      <span
        className="size-[72px] flex-none rounded-[10px] md:size-[120px] md:rounded-xl"
        style={{ background: s.color }}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-[3px] md:flex-[1_1_240px] md:gap-1.5">
        <span className="text-[11px] tracking-[0.48px] text-base-400 md:text-[12px]">FEATURED</span>
        <a href={ROUTES.song} className="font-title text-[17px] font-medium text-white md:text-[24px]">
          {s.title}
        </a>
        <span className="text-[12px] text-base-400 md:hidden">
          {s.artist} · #{s.edition}
        </span>
        <span className="hidden text-[14px] text-base-400 md:inline">
          {s.artist} · Edition #{s.edition} of {s.editions}
        </span>
      </div>
      <button
        aria-label="Play"
        className="flex size-11 flex-none items-center justify-center rounded-lg bg-[#F5F5F5] md:size-12"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 md:size-[18px]">
          <path d="M7 4l13 8-13 8z" fill="#0F0F0F" />
        </svg>
      </button>
    </section>
  );
}
