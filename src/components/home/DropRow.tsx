import type { DropCard } from "@/lib/fixtures/home";
import { ROUTES } from "@/lib/routes";
import SectionHeader from "./SectionHeader";

export default function DropRow({ title, cards }: { title: string; cards: DropCard[] }) {
  return (
    <section className="flex flex-col gap-4 pl-4 md:gap-5 md:pl-0">
      <SectionHeader title={title} mobileSize="text-[21px]" />
      <div className="no-scrollbar flex gap-3.5 overflow-x-auto pb-1 md:gap-4">
        {cards.map((card) => (
          <a
            key={card.title}
            href={ROUTES.song}
            className="flex flex-[0_0_220px] flex-col overflow-hidden rounded-xl border border-line md:gap-2.5 md:overflow-visible md:rounded-none md:border-0"
          >
            <span className="h-[220px] md:rounded-xl" style={{ background: card.color }} />
            <span className="flex flex-col gap-[3px] p-3 md:gap-0.5 md:p-0">
              <span className="font-title text-[15px] font-medium md:text-base">{card.title}</span>
              <span className="text-xs text-base-500">{card.meta}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
