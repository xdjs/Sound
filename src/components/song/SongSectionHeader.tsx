// Section title and its one-line description. Mobile copy is shorter; without
// a mobileSubtitle the description is desktop-only.
export default function SongSectionHeader({
  title,
  subtitle,
  mobileTitle = title,
  mobileSubtitle,
}: {
  title: string;
  subtitle: string;
  mobileTitle?: string;
  mobileSubtitle?: string;
}) {
  return (
    <div>
      <h2 className="font-title m-0 text-[26px] leading-[normal] font-medium md:text-[28px] md:leading-[34px] md:text-ink">
        <span className="md:hidden">{mobileTitle}</span>
        <span className="hidden md:inline">{title}</span>
      </h2>
      {mobileSubtitle && <p className="mt-1 text-sm text-base-500 md:hidden">{mobileSubtitle}</p>}
      <p className="mt-1.5 hidden text-sm text-base-500 md:block">{subtitle}</p>
    </div>
  );
}
