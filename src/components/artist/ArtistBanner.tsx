import MobileTopBar from "@/components/shell/MobileTopBar";

// Dark banner across the top; on mobile it also carries the wordmark and menu.
export default function ArtistBanner() {
  return (
    <div className="flex h-[232px] flex-col bg-[linear-gradient(180deg,#0F0F0F,#262626)] p-4 md:h-[200px] md:p-0">
      <MobileTopBar inverted />
    </div>
  );
}
