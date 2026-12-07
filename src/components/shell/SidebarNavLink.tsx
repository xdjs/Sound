"use client";

import Link from "next/link";
import useIsActive from "./useIsActive";

export default function SidebarNavLink({ label, href }: { label: string; href: string }) {
  const active = useIsActive(href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`font-title text-[22px] font-medium ${
        active
          ? "border-l-[3px] border-base-800 pl-[17px] text-base-800"
          : "pl-5 text-base-500 hover:text-base-800"
      }`}
    >
      {label}
    </Link>
  );
}
