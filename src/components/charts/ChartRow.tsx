import { COLLECTOR_COLORS, type ChartEntry } from "@/lib/fixtures/charts";
import { ROUTES } from "@/lib/routes";
import RankMove from "./RankMove";

// Desktop: rank, 120 px cover, genre / title / artist / collectors, status and actions.
export default function ChartRow({ entry }: { entry: ChartEntry }) {
  return (
    <li className="hidden flex-wrap items-center gap-5 border-t border-hairline py-4 md:flex">
      <span className="flex w-9 flex-col items-center gap-0.5">
        <span className="font-title text-xl font-medium">{entry.rank}</span>
        <RankMove move={entry.move} className="text-[11px]" />
      </span>
      <a
        href={ROUTES.song}
        aria-label={entry.title}
        className="size-[120px] flex-none rounded-[10px]"
        style={{ background: entry.color }}
      />
      <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-1.5">
        <span className="text-xs text-base-500 uppercase">{entry.genre}</span>
        <a href={ROUTES.song} className="font-title text-xl font-medium">
          {entry.title}
        </a>
        <a href={ROUTES.artist} className="text-sm text-base-500">
          {entry.artist}
        </a>
        <div className="mt-1 flex items-center gap-2">
          <div className="flex">
            {COLLECTOR_COLORS.map((color, i) => (
              <span
                key={color}
                className={`size-[22px] rounded-full border-2 border-white ${i ? "-ml-[7px]" : ""}`}
                style={{ background: color }}
              />
            ))}
          </div>
          <span className="text-[13px] text-base-500">{entry.mints} mints</span>
        </div>
      </div>
      <span className="w-[100px] text-[13px] text-base-500">{entry.status}</span>
      <button className="font-title h-11 rounded-md bg-[#262626] px-5 text-sm font-medium text-white">
        Collect Now
      </button>
      <button
        aria-label="Play"
        className="flex size-11 items-center justify-center rounded-full border border-line bg-white"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 4l13 8-13 8z" fill="#262626" />
        </svg>
      </button>
    </li>
  );
}
