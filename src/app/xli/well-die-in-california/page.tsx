import type { Metadata } from "next";
import Audience from "@/components/song/Audience";
import BehindTheMusic from "@/components/song/BehindTheMusic";
import CollectPanel from "@/components/song/CollectPanel";
import ContractDetails from "@/components/song/ContractDetails";
import Rewards from "@/components/song/Rewards";
import SongActions from "@/components/song/SongActions";
import SongActionsMobile from "@/components/song/SongActionsMobile";
import SongHero from "@/components/song/SongHero";
import SongHeroMobile from "@/components/song/SongHeroMobile";
import SongTabs from "@/components/song/SongTabs";
import WaveformCard from "@/components/song/WaveformCard";
import { SONG } from "@/lib/fixtures/song";

export const metadata: Metadata = {
  title: `${SONG.title} by ${SONG.artist} · Sound`,
};

export default function SongPage() {
  return (
    <main className="flex flex-col">
      <SongHero />
      <SongHeroMobile />
      <div className="flex flex-col gap-5 p-4 md:flex-row md:flex-wrap md:items-start md:gap-16 md:p-6">
        <div className="flex min-w-0 flex-col gap-5 md:max-w-[671px] md:flex-[999_1_480px] md:gap-7">
          <SongActions />
          <SongActionsMobile />
          <WaveformCard />
          <SongTabs />
          <BehindTheMusic />
          <Audience />
          <Rewards />
          <ContractDetails />
        </div>
        <CollectPanel />
      </div>
    </main>
  );
}
