"use client";

import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SITE } from "@/constants/site";
import { useLanguage } from "@/hooks/useLanguage";
import { getWhatsAppGeneralLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Menu, MessageCircle, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const { t, locale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = useMemo(
    () => [
      { href: "/#hero", label: t.nav.home },
      { href: "/#menu", label: t.nav.menu },
      { href: "/#about", label: t.nav.about },
      { href: "/#offers", label: t.nav.offers },
      { href: "/#gallery", label: t.nav.gallery },
      { href: "/#contact", label: t.nav.contact },
    ],
    [t],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-40 w-full transition-all duration-500",
          scrolled
            ? "border-b border-stone-200/80 bg-white/90 py-3 shadow-sm backdrop-blur-xl dark:border-stone-800/80 dark:bg-stone-950/90"
            : "bg-transparent py-5",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label={`${SITE.name}${t.header.homeAria}`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/30 transition-transform group-hover:scale-105">
              <UtensilsCrossed className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-bold text-stone-900 dark:text-white">
                {SITE.name}
              </span>
              <span className="hidden text-xs text-stone-500 sm:block dark:text-stone-400">
                {t.header.tagline}
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label={t.header.mainNav}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-orange-500/10 hover:text-orange-600 dark:text-stone-300 dark:hover:text-orange-400"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher className="hidden lg:inline-flex" />
            <ThemeToggle />
            <a
              href={getWhatsAppGeneralLink(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-green-500/20 transition-all hover:scale-105 hover:brightness-110 sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              {t.common.whatsapp}
            </a>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 lg:hidden dark:border-stone-700"
              onClick={() => setMenuOpen(true)}
              aria-label={t.header.openMenu}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
