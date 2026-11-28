"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string; icon: string; badge?: number; exact?: boolean };

export function NavLinks({ items, variant }: { items: NavItem[]; variant: "top" | "bottom" }) {
  const pathname = usePathname();
  const isActive = (item: NavItem) => (item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(item.href + "/"));

  if (variant === "top") {
    return (
      <ul className="flex items-center gap-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`relative whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-semibold ${isActive(item) ? "bg-primary-light text-primary" : "text-ink hover:text-primary"}`}
            >
              {item.label}
              {item.badge ? <span className="badge ml-1.5 bg-accent text-white">{item.badge}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  // Auf dem Handy zweizeilig: die Menüpunkte werden auf zwei Reihen verteilt,
  // damit jede Spalte breit genug für die Bezeichnung ist (keine Überlappung).
  const columns = items.length > 5 ? Math.ceil(items.length / 2) : items.length;

  return (
    <ul className="grid gap-y-1 px-1 pt-1" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {items.map((item) => (
        <li key={item.href} className="min-w-0">
          <Link
            href={item.href}
            className={`relative flex flex-col items-center gap-0.5 rounded-md px-0.5 py-1.5 text-center text-[11px] font-semibold leading-tight ${isActive(item) ? "bg-primary-light text-primary" : "text-muted"}`}
          >
            <span aria-hidden className="text-lg leading-none">{item.icon}</span>
            <span className="block w-full hyphens-auto break-words">{item.label}</span>
            {item.badge ? <span className="absolute right-1/4 top-1 h-2 w-2 rounded-full bg-accent" /> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
