// Section title with "See All": a bordered button on desktop, a chevron on mobile.
export default function SectionHeader({
  title,
  mobileSize,
  href = "#",
}: {
  title: string;
  mobileSize: string;
  href?: string;
}) {
  return (
    <div className="flex h-9 items-center justify-between pr-4 md:h-auto md:pr-0">
      <h2 className={`font-title m-0 font-medium text-black md:text-[22px] md:leading-[26px] ${mobileSize}`}>
        {title}
      </h2>
      <a href={href} aria-label="See all" className="flex size-8 items-center justify-end md:hidden">
        <svg width="13" height="20" viewBox="0 0 13 20" fill="none" stroke="#0E1213" strokeWidth="2" aria-hidden="true">
          <path d="M3 2l8 8-8 8" />
        </svg>
      </a>
      <a
        href={href}
        className="font-title hidden h-8 items-center rounded-md border border-line px-2.5 text-[13px] font-medium text-black md:flex"
      >
        See All
      </a>
    </div>
  );
}
