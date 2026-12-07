import type { Metadata } from "next";
import ArtistsBacked from "@/components/collector/ArtistsBacked";
import CollectorBanner from "@/components/collector/CollectorBanner";
import CollectorHeader from "@/components/collector/CollectorHeader";
import CollectorHeaderMobile from "@/components/collector/CollectorHeaderMobile";
import CollectorStats from "@/components/collector/CollectorStats";
import FeaturedSound from "@/components/collector/FeaturedSound";
import RecentActivity from "@/components/collector/RecentActivity";
import Shelves from "@/components/collector/Shelves";

export const metadata: Metadata = { title: "MadeInTheFuture · Sound" };

export default function CollectorPage() {
  return (
    <main className="flex flex-col leading-[normal] md:pb-16">
      <CollectorBanner />
      <div className="flex max-w-[1080px] flex-col gap-5 px-5 md:gap-7 md:px-8">
        <CollectorHeader />
        <CollectorHeaderMobile />
        <CollectorStats />
        <FeaturedSound />
        <Shelves />
        <div className="flex flex-col gap-10 md:flex-row md:flex-wrap">
          <ArtistsBacked />
          <RecentActivity />
        </div>
      </div>
    </main>
  );
}
