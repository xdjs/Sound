import { ICONS } from "@/lib/fixtures/icons";
import Icon from "./Icon";

// Translucent search and sign-in over a tinted desktop header (Home, Song).
export default function HeroSearch({ className = "" }: { className?: string }) {
  return (
    <div className={`hidden gap-3 md:flex ${className}`}>
      <label className="flex flex-1">
        <span className="sr-only">Search</span>
        <input
          placeholder="Search for anything"
          className="h-10 flex-1 rounded-md bg-white/25 px-[26px] text-sm text-white placeholder:text-white/85 focus:outline-none"
        />
      </label>
      <a
        href="#"
        aria-label="Sign in"
        className="flex size-10 flex-none items-center justify-center rounded-md bg-base-200"
      >
        <Icon d={ICONS.user} stroke="#262626" />
      </a>
    </div>
  );
}
