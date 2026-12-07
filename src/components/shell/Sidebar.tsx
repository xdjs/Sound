import { ICONS } from "@/lib/fixtures/icons";
import { UPCOMING } from "@/lib/fixtures/home";
import { ROUTES } from "@/lib/routes";
import Icon from "./Icon";
import SidebarNavLink from "./SidebarNavLink";
import Wordmark from "./Wordmark";

const NAV = [
  { label: "Home", href: ROUTES.home },
  { label: "Feed", href: "#" },
  { label: "Charts", href: ROUTES.charts },
];

const LIBRARY = [
  { label: "My Collection", d: ICONS.collection },
  { label: "Liked Sounds", d: ICONS.heart },
  { label: "Create Playlist", d: ICONS.plus },
];

export default function Sidebar() {
  return (
    <nav
      aria-label="Main"
      className="sticky top-0 hidden h-screen w-[240px] flex-none flex-col gap-5 overflow-y-auto border-r border-hairline bg-white px-5 py-4 md:flex"
    >
      <Wordmark />
      <div className="-ml-5 flex flex-col gap-3">
        {NAV.map((item) => (
          <SidebarNavLink key={item.label} {...item} />
        ))}
      </div>

      <div className="flex flex-col gap-3 border-t border-hairline pt-3">
        <a href="#" className="flex justify-between text-xs text-base-500">
          UPCOMING<span aria-hidden="true">→</span>
        </a>
        {UPCOMING.map((drop) => (
          <a key={drop.title} href="#" className="flex items-center gap-2.5">
            <span className="size-8 flex-none rounded" style={{ background: drop.color }} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[13px] font-medium">{drop.title}</span>
              <span className="text-xs text-base-500">{drop.artist}</span>
            </span>
            <span className="text-[11px] text-base-500">{drop.in}</span>
          </a>
        ))}
      </div>

      <div className="flex flex-col gap-1.5 border-t border-hairline pt-3">
        <div className="mb-1 text-xs text-base-500">LIBRARY</div>
        {LIBRARY.map((item) => (
          <a
            key={item.label}
            href="#"
            className="flex h-8 items-center gap-3 text-sm font-medium text-base-800"
          >
            <Icon d={item.d} />
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
