"use client";

import { LogIn, Menu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/components/auth/AuthProvider";
import { cn } from "@/components/ui/cn";
import { useStore } from "@/lib/store/store";
import { ADMIN_NAV, DESKTOP_EXTRA, isActive, PRIMARY_NAV, SECONDARY_NAV } from "./nav";
import { OfflineBanner } from "./OnlineStatus";

function AccountButton() {
  const { enabled, user, loading } = useAuth();
  if (!enabled || loading) return null;
  if (!user)
    return (
      <Link href="/login" className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-fg focus-ring">
        <LogIn className="h-4 w-4" aria-hidden="true" />
        تسجيل الدخول
      </Link>
    );
  return (
    <Link href="/profile" className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft text-accent focus-ring" aria-label="الملف الشخصي">
      <UserRound className="h-5 w-5" />
    </Link>
  );
}

export function AppHeader() {
  const pathname = usePathname();
  const { profile } = useAuth();
  const focus = useStore((s) => s.settings.focusMode);
  const isReader = /^\/quran\/\d+/.test(pathname);
  const staff = profile?.role === "admin" || profile?.role === "editor";
  if (focus && isReader) return null;
  const desktopNav = [...PRIMARY_NAV, ...DESKTOP_EXTRA];
  return (
    <header className="oasis-app-header sticky top-0 z-40 border-b border-line/80 bg-bg/95 shadow-[0_1px_16px_-14px_rgba(25,63,50,.35)] backdrop-blur-xl supports-[backdrop-filter]:bg-bg/85">
      <OfflineBanner />
      <div className="mx-auto flex h-[4.25rem] max-w-[88rem] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-5">
        <Link href="/today" className="shrink-0 rounded-xl focus-ring" aria-label="واحة القرآن — اليوم">
          <Logo />
        </Link>
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-1 xl:flex">
          {desktopNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={cn(
                "rounded-xl px-2 py-2 text-[13px] font-semibold transition-colors focus-ring",
                isActive(pathname, item.href) ? "bg-accent-soft text-primary shadow-[inset_0_-2px_0_var(--accent)]" : "text-muted hover:bg-surface-2 hover:text-fg",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 xl:flex">
            {[...SECONDARY_NAV.filter((i) => ["/stats", "/saved", "/profile", "/tasbih", "/qibla"].includes(i.href)), ...(staff ? [ADMIN_NAV] : [])].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-full focus-ring",
                  isActive(pathname, item.href) ? "bg-accent-soft text-fg" : "text-muted hover:bg-surface-2 hover:text-fg",
                )}
              >
                <item.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
          <AccountButton />
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const { profile } = useAuth();
  const [open, setOpen] = useState(false);
  const focus = useStore((s) => s.settings.focusMode);
  const isReader = /^\/quran\/\d+/.test(pathname);
  const staff = profile?.role === "admin" || profile?.role === "editor";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (focus && isReader) return null;
  const moreActive = SECONDARY_NAV.some((i) => isActive(pathname, i.href));
  const more = [...SECONDARY_NAV, ...(staff ? [ADMIN_NAV] : [])];

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-deep/30 backdrop-blur-[1px] xl:hidden" onClick={() => setOpen(false)} aria-hidden="true" />
      )}
      <div
        id="more-menu"
        className={cn(
          "oasis-more-sheet fixed inset-x-3 z-50 mx-auto max-w-lg rounded-[1.5rem] border border-line bg-surface p-4 transition-all xl:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0",
        )}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" aria-hidden="true" />
        <div className="mb-3 flex items-center justify-between"><div><p className="text-xs font-semibold text-accent">واحة القرآن</p><h2 className="text-lg font-extrabold">جميع الأقسام</h2></div><button type="button" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} aria-label="إغلاق القائمة" className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface-2 focus-ring"><X className="h-5 w-5" /></button></div>
        <nav aria-label="أقسام إضافية" className="grid grid-cols-3 gap-2">
          {more.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-2xl px-2 py-3 text-center text-[13px] font-semibold focus-ring",
                isActive(pathname, item.href) ? "bg-accent-soft text-fg" : "text-muted hover:bg-surface-2",
              )}
            >
              <item.icon className="h-5 w-5 text-accent" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
        <a href="https://jamal-badawi-memorial.vercel.app/" tabIndex={open ? 0 : -1} className="mt-3 block rounded-xl border border-line px-3 py-3 text-center text-sm font-semibold text-muted focus-ring">في ذكرى جمال بدوي (أبو خالد)</a>
      </div>
      <nav
        aria-label="التنقل السفلي"
        className="app-dock safe-bottom fixed inset-x-3 bottom-3 z-50 mx-auto max-w-lg rounded-[1.65rem] border border-line bg-surface/95 backdrop-blur-xl xl:hidden"
      >
        <ul className="grid h-16 grid-cols-5 px-1">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold focus-ring",
                    active ? "text-primary" : "text-muted",
                  )}
                >
                  <span className={cn("grid h-8 w-12 place-items-center rounded-xl transition-colors", active && "bg-accent-soft ring-1 ring-accent/15")}>
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="more-menu"
              className={cn(
                "flex h-full w-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold focus-ring",
                open || moreActive ? "text-primary" : "text-muted",
              )}
            >
              <span className={cn("grid h-8 w-12 place-items-center rounded-xl", (open || moreActive) && "bg-accent-soft ring-1 ring-accent/15")}>
                {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
              </span>
              المزيد
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
