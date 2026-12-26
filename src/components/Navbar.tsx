import { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "wouter";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { t } = useTranslation();
  const [location] = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  // The header stays on screen, and its height depends on how many rows its content needs
  // at this width and in this language. Whatever has to fit below it reads the height here.
  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const links = [
    { href: "/", label: t("nav.worldSituation") },
    { href: "/ranking", label: t("nav.ranking") },
    { href: "/comparar", label: t("nav.compare") },
    { href: "/evolucion", label: t("nav.evolution") },
  ];

  return (
    <header ref={headerRef} className="sticky top-0 z-20 border-b border-border bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-display text-lg font-semibold text-foreground">
            {t("appName")}
          </Link>
          <span className="tabular hidden rounded-full border border-hairline px-2.5 py-1 text-[10px] tracking-widest text-ink-muted uppercase sm:inline-block">
            {t("stamp")}
          </span>
        </div>

        {/* On a phone the links and the language switcher do not fit side by side: the
            switcher goes up next to the name and the links get a row of their own, where
            they wrap if a longer language or a bigger font needs it. */}
        <div className="contents sm:flex sm:items-center sm:gap-4">
          <nav className="order-last flex w-full flex-wrap items-center gap-0.5 sm:order-none sm:w-auto sm:gap-1">
            {links.map((link) => {
              const active = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-md px-2 py-1.5 text-sm font-medium transition-colors sm:px-3",
                    active
                      ? "bg-surface-2 text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
