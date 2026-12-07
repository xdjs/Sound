import { ICONS } from "@/lib/fixtures/icons";
import { ROUTES } from "@/lib/routes";
import TabBarLink from "./TabBarLink";

const TABS = [
  { label: "Home", href: ROUTES.home, d: ICONS.home },
  { label: "Feed", href: "#", d: ICONS.feed },
  { label: "Search", href: "#", d: ICONS.search },
  { label: "Charts", href: ROUTES.charts, d: ICONS.charts },
  { label: "Profile", href: ROUTES.collector, d: ICONS.user },
];

export default function MobileTabBar() {
  return (
    <nav aria-label="Tabs" className="grid grid-cols-5 pt-1.5 pb-[18px] md:hidden">
      {TABS.map((tab) => (
        <TabBarLink key={tab.label} {...tab} />
      ))}
    </nav>
  );
}
