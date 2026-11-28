import { getTranslations } from "next-intl/server";
import { Logo } from "@/components/Logo";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { NavLinks, type NavItem } from "@/components/NavLinks";
import { LegalLinks } from "@/components/LegalLinks";
import { signOut } from "@/app/actions/auth";
import type { Profile } from "@/lib/types";

export async function AppShell({ profile, items, home, children }: { profile: Profile; items: NavItem[]; home: string; children: React.ReactNode }) {
  const t = await getTranslations("common");
  const name = [profile.first_name, profile.last_name].filter(Boolean).join(" ") || profile.email;

  return (
    <div className="flex min-h-dvh flex-col pb-32 xl:pb-0">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <div className="min-w-0 xl:shrink-0"><Logo href={home} /></div>
          <nav className="hidden min-w-0 xl:block">
            <NavLinks items={items} variant="top" />
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden whitespace-nowrap text-sm text-muted 2xl:inline">{name}</span>
            <LanguageSwitch />
            <form action={signOut}>
              <button className="text-sm font-semibold text-primary hover:underline">{t("logout")}</button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>
      <footer className="border-t border-line py-4 text-center text-xs text-muted">
        <LegalLinks />
      </footer>
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface pb-[max(0.25rem,env(safe-area-inset-bottom))] xl:hidden">
        <NavLinks items={items} variant="bottom" />
      </nav>
    </div>
  );
}
