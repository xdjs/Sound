import Link from "next/link";

export default function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      className={`font-title flex h-8 w-[72px] items-center justify-center rounded-md text-xs font-medium tracking-[1px] ${
        inverted ? "bg-white text-[#262626]" : "bg-[#262626] text-white"
      }`}
    >
      SOUND
    </Link>
  );
}
