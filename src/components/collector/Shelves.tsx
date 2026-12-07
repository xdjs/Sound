import { SHELVES } from "@/lib/fixtures/collector";
import FilterButtons from "./FilterButtons";
import ShelfCard from "./ShelfCard";

// Shelves: filters and a sideways row on mobile, "See All" and a grid on desktop.
export default function Shelves() {
  return (
    <section className="flex flex-col gap-3 md:gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-title m-0 text-[22px] font-medium">Shelves</h2>
        <a
          href="#"
          className="font-title hidden h-8 items-center rounded-full border border-line px-3.5 text-[13px] font-medium md:flex"
        >
          See All
        </a>
      </div>
      <div className="md:hidden">
        <FilterButtons labels={["All", "Created", "Liked"]} />
      </div>
      <div className="no-scrollbar -mr-5 flex gap-3 overflow-x-auto md:mr-0 md:grid md:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] md:gap-4 md:overflow-visible">
        {SHELVES.map((shelf) => (
          <ShelfCard key={shelf.title} shelf={shelf} />
        ))}
      </div>
    </section>
  );
}
