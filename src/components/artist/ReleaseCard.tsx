import type { Release } from "@/lib/fixtures/artist";
import { ROUTES } from "@/lib/routes";

// Bordered card: 160 px cover on mobile (where sold-out editions say so), square on desktop.
export default function ReleaseCard({ release }: { release: Release }) {
  return (
    <a
      href={ROUTES.song}
      className={`${release.desktopOnly ? "hidden md:flex" : "flex"} flex-col overflow-hidden rounded-xl border border-line`}
    >
      <span className="h-40 md:aspect-square md:h-auto" style={{ background: release.color }} />
      <span className="flex flex-col gap-0.5 p-2.5 md:gap-[3px] md:p-3">
        <span className="font-title text-sm font-medium md:text-[15px]">{release.title}</span>
        <span className="text-xs text-base-500">
          {release.date} ·{" "}
          {release.soldOut ? (
            <>
              <span className="md:hidden">sold out</span>
              <span className="hidden md:inline">{release.edition}</span>
            </>
          ) : (
            release.edition
          )}
        </span>
      </span>
    </a>
  );
}
