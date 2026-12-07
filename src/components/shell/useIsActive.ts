"use client";

import { usePathname } from "next/navigation";

export default function useIsActive(href: string) {
  const pathname = usePathname();
  if (href === "#") return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
