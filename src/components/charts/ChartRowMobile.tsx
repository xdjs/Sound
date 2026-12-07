import Icon from "@/components/shell/Icon";
import type { ChartEntry } from "@/lib/fixtures/charts";
import { ICONS } from "@/lib/fixtures/icons";
import { ROUTES } from "@/lib/routes";
import RankMove from "./RankMove";

// Mobile: the whole row links to the song; 64 px cover, title, artist, mints and status.
export default function ChartRowMobile({ entry }: { entry: ChartEntry }) {
  return (
    <li className="md:hidden">
      <a href={ROUTES.song} className="flex items-center gap-3 border-t border-hairline py-3">
        <span className="flex w-[26px] flex-col items-center">
          <span className="font-title text-[17px] font-medium">{entry.rank}</span>
          <RankMove move={entry.move} className="text-[10px]" />
        </span>
        <span className="size-16 flex-none rounded-lg" style={{ background: entry.color }} />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="font-title truncate text-base font-medium">{entry.title}</span>
          <span className="text-[13px] text-base-500">{entry.artist}</span>
          <span className="text-xs text-base-500">
            {entry.mints} mints · {entry.status}
          </span>
        </span>
        <Icon d={ICONS.chevronRight} size={16} stroke="#A3A3A3" strokeWidth={2} />
      </a>
    </li>
  );
}
