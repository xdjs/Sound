import type { Metadata } from "next";
import ChartKinds from "@/components/charts/ChartKinds";
import ChartKindsMobile from "@/components/charts/ChartKindsMobile";
import ChartRow from "@/components/charts/ChartRow";
import ChartRowMobile from "@/components/charts/ChartRowMobile";
import ChartsHeader from "@/components/charts/ChartsHeader";
import ChartTabs from "@/components/charts/ChartTabs";
import SortMenu from "@/components/charts/SortMenu";
import TimeRange from "@/components/charts/TimeRange";
import { CHART_ENTRIES } from "@/lib/fixtures/charts";

export const metadata: Metadata = { title: "Charts | Sound" };

export default function ChartsPage() {
  return (
    <main className="flex flex-col gap-4 px-4 pt-4 md:gap-5 md:px-8 md:pt-6 md:pb-16">
      <ChartsHeader />
      <ChartTabs />
      <ChartKindsMobile />
      <div className="-mt-2 flex items-center justify-between md:mt-0 md:flex-wrap md:items-stretch md:gap-3">
        <ChartKinds />
        <SortMenu />
        <TimeRange />
      </div>
      <ol className="flex flex-col">
        {CHART_ENTRIES.map((entry) => (
          <ChartRow key={entry.rank} entry={entry} />
        ))}
        {CHART_ENTRIES.map((entry) => (
          <ChartRowMobile key={entry.rank} entry={entry} />
        ))}
      </ol>
    </main>
  );
}
