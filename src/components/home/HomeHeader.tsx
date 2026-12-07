import HeroSearch from "@/components/shell/HeroSearch";
import MobileTopBar from "@/components/shell/MobileTopBar";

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
      <MobileTopBar inverted />

      <HeroSearch />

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
