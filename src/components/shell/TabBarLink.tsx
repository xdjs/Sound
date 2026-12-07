"use client";

import Link from "next/link";
import Icon from "./Icon";
import useIsActive from "./useIsActive";

export default function TabBarLink({ label, href, d }: { label: string; href: string; d: string }) {
  const active = useIsActive(href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-12 flex-col items-center justify-center gap-1 text-[11px] ${
        active ? "text-[#262626]" : "text-base-400"
      }`}
    >
      <Icon d={d} size={22} />
      <span>{label}</span>
    </Link>
  );
}
