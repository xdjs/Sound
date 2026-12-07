import type { ViralSound } from "@/lib/fixtures/home";
import { ROUTES } from "@/lib/routes";
import MovementIcon from "./MovementIcon";

// One ranked sound: 68 px cover on mobile, 96 px on desktop, rank tab in the corner.
export default function ViralRow({ sound }: { sound: ViralSound }) {
  return (
    <a href={ROUTES.song} className="flex h-[92px] items-center gap-3 md:h-auto md:gap-7">
      <span
        className="relative size-[68px] flex-none overflow-hidden rounded-lg md:size-24 md:rounded"
        style={{ background: sound.color }}
      >
        <span className="absolute top-0 left-0 flex h-10 w-7 flex-col items-center gap-1 rounded-br-lg bg-ink/90 pt-1.5">
          <span className="font-title text-sm leading-3 font-medium text-white">{sound.rank}</span>
          <MovementIcon movement={sound.movement} />
        </span>
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-[11px] leading-[14px] text-base-500 md:text-sm md:leading-[18px]">
          {sound.artist}
        </span>
        <span className="font-title truncate text-base leading-5 font-medium text-[#262626] md:text-lg md:leading-[22px]">
          {sound.title}
        </span>
        <span className="text-[11px] leading-[14px] text-base-500 md:text-xs md:leading-4">
          {sound.meta}
        </span>
      </span>
    </a>
  );
}
