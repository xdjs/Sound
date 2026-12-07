import type { Metadata } from "next";
import ArtistBanner from "@/components/artist/ArtistBanner";
import ArtistCollectors from "@/components/artist/ArtistCollectors";
import ArtistHeader from "@/components/artist/ArtistHeader";
import ArtistReleases from "@/components/artist/ArtistReleases";
import ArtistStats from "@/components/artist/ArtistStats";
import FollowButton from "@/components/artist/FollowButton";
import { ARTIST } from "@/lib/fixtures/artist";

export const metadata: Metadata = {
  title: `${ARTIST.name} | Sound`,
};

export default function ArtistPage() {
  return (
    <main className="flex flex-col md:pb-16">
      <ArtistBanner />
      <div className="flex max-w-[1080px] flex-col gap-[22px] px-5 md:gap-7 md:px-8">
        <ArtistHeader />
        <ArtistStats />
        <FollowButton className="md:hidden" />
        <div className="flex flex-col gap-[22px] md:flex-row md:flex-wrap md:gap-10">
          <ArtistReleases />
          <ArtistCollectors />
        </div>
      </div>
    </main>
  );
}
