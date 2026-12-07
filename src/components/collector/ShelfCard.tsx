import type { Shelf } from "@/lib/fixtures/collector";

// A shelf: four covers in a 2×2 grid, then its name and size.
export default function ShelfCard({ shelf }: { shelf: Shelf }) {
  return (
    <a href="#" className="flex flex-[0_0_160px] flex-col gap-2 rounded-xl border border-line p-2.5 md:gap-2.5 md:p-3">
      <span className="grid grid-cols-2 gap-1">
        {shelf.colors.map((color, i) => (
          <span key={i} className="h-[66px] rounded-md md:aspect-square md:h-auto" style={{ background: color }} />
        ))}
      </span>
      <span className="font-title text-[14px] font-medium md:text-[15px]">{shelf.title}</span>
      <span className="text-[12px] text-base-500">{shelf.sounds} sounds</span>
    </a>
  );
}
