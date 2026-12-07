// Details is the only tab built so far; Activity is a placeholder link.
export default function SongTabs() {
  return (
    <nav aria-label="Song" className="flex gap-6 border-b border-line">
      <a
        href="#"
        aria-current="page"
        className="border-b-2 border-[#262626] pb-2.5 text-[15px] font-medium md:font-title md:border-base-800 md:pb-2 md:text-lg md:text-base-800"
      >
        Details
      </a>
      <a href="#" className="pb-2.5 text-[15px] text-base-500 md:font-title md:pb-2 md:text-lg md:font-medium">
        Activity
      </a>
    </nav>
  );
}
