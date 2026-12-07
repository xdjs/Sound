import Icon from "@/components/shell/Icon";
import Wordmark from "@/components/shell/Wordmark";
import { ICONS } from "@/lib/fixtures/icons";

function Dashes({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`flex gap-1.5 md:gap-2 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={`h-1 w-10 rounded-sm md:h-[3px] md:w-16 ${i === 0 ? "bg-white" : "bg-white/35"}`}
        />
      ))}
    </span>
  );
}

export default function HomeHeader() {
  return (
    <div className="flex flex-col gap-3.5 md:gap-4">
      {/* Mobile top bar */}
      <div className="flex items-center justify-between md:hidden">
        <Wordmark inverted />
        <button aria-label="Menu" className="flex size-11 items-center justify-center">
          <Icon d={ICONS.menu} size={22} stroke="#FFF" strokeWidth={2} />
        </button>
      </div>

      {/* Desktop search */}
      <div className="hidden gap-3 md:flex">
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

      <div className="flex flex-col items-center gap-3.5 md:flex-row md:flex-wrap md:justify-between md:gap-3">
        <p className="text-center text-[15px] text-[#E5E5E5] md:text-left md:text-sm md:text-white/75">
          Discover <b className="font-medium text-white">new music</b> and prove you were there{" "}
          <b className="font-medium text-white">first</b>
        </p>
        <Dashes className="justify-center" />
      </div>
    </div>
  );
}
