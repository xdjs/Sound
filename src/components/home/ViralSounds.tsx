import { VIRAL_SOUNDS } from "@/lib/fixtures/home";
import { ROUTES } from "@/lib/routes";
import SectionHeader from "./SectionHeader";
import ViralRow from "./ViralRow";

// Two columns of five. On mobile the columns are 325 px wide and swipe sideways.
export default function ViralSounds() {
  const columns = [VIRAL_SOUNDS.slice(0, 5), VIRAL_SOUNDS.slice(5)];
  return (
    <section aria-label="Viral Sounds This Week" className="flex flex-col gap-1 pl-4 md:gap-5 md:pl-0">
      <SectionHeader title="Viral Sounds This Week" href={ROUTES.charts} mobileSize="text-lg leading-[22px]" />
      <ol className="no-scrollbar grid auto-cols-[325px] grid-flow-col gap-5 overflow-x-auto md:grid-flow-row md:grid-cols-2 md:gap-x-6">
        {columns.map((column, i) => (
          <li key={i} className="flex flex-col md:gap-5">
            {column.map((sound) => (
              <ViralRow key={sound.rank} sound={sound} />
            ))}
          </li>
        ))}
      </ol>
    </section>
  );
}
