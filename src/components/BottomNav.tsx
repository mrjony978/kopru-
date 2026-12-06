"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Bosh" },
  { href: "/darslar", label: "Darslar" },
  { href: "/takror", label: "Takror" },
  { href: "/mashq", label: "Mashq" },
  { href: "/talaffuz", label: "Talaffuz" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav" aria-label="Asosiy menyu">
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={active ? "nav-item nav-active" : "nav-item"}
            aria-current={active ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
