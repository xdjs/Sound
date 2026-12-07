import DropRow from "@/components/home/DropRow";
import FeaturedDrop from "@/components/home/FeaturedDrop";
import FeaturedDropMobile from "@/components/home/FeaturedDropMobile";
import HomeHeader from "@/components/home/HomeHeader";
import ViralSounds from "@/components/home/ViralSounds";
import { DROP_ROWS } from "@/lib/fixtures/home";

export default function Home() {
  return (
    <main className="flex flex-col gap-8 bg-[linear-gradient(180deg,#1E4D2B_0px,#FFFFFF_420px)] pt-4 md:bg-[linear-gradient(180deg,#23432C_0px,#FFFFFF_560px)] md:p-6">
      <div className="flex flex-col gap-3.5 px-4 md:gap-8 md:px-0">
        <HomeHeader />
        <FeaturedDrop />
        <FeaturedDropMobile />
      </div>
      <ViralSounds />
      {DROP_ROWS.map((row) => (
        <DropRow key={row.title} title={row.title} cards={row.cards} />
      ))}
    </main>
  );
}
