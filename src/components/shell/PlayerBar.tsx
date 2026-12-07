import { NOW_PLAYING } from "@/lib/fixtures/home";

function PauseIcon({ fill }: { fill: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 4h4v16H6zM14 4h4v16h-4z" fill={fill} />
    </svg>
  );
}

export default function PlayerBar() {
  return (
    <div className="flex items-center gap-2.5 border-b border-hairline px-3 py-2 md:h-[72px] md:gap-4 md:border-0 md:px-6 md:py-0">
      <span
        className="size-10 flex-none rounded-md md:size-12 md:rounded"
        style={{ background: NOW_PLAYING.color }}
      />
      <span className="flex min-w-0 flex-1 flex-col md:flex-[0_1_220px]">
        <span className="font-title text-sm font-medium">{NOW_PLAYING.title}</span>
        <span className="text-xs text-base-500">{NOW_PLAYING.artist}</span>
      </span>
      <button
        aria-label="Pause"
        className="flex size-11 flex-none items-center justify-center md:size-10 md:rounded-full md:bg-[#262626]"
      >
        <span className="md:hidden">
          <PauseIcon fill="#262626" />
        </span>
        <span className="hidden md:inline">
          <PauseIcon fill="#FFF" />
        </span>
      </button>
      <span className="hidden font-mono text-xs text-base-500 md:inline">{NOW_PLAYING.elapsed}</span>
      <span className="relative hidden h-1 flex-1 rounded-sm bg-line md:block">
        <span
          className="absolute inset-y-0 left-0 rounded-sm bg-[#262626]"
          style={{ width: `${NOW_PLAYING.progress}%` }}
        />
      </span>
      <span className="hidden font-mono text-xs text-base-500 md:inline">{NOW_PLAYING.duration}</span>
    </div>
  );
}
