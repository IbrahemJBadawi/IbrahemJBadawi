import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/layout/Footer";
import { OfflineBanner } from "@/components/layout/OnlineStatus";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="oasis-site-header sticky top-0 z-40 border-b border-line/60 bg-bg/85 backdrop-blur">
        <OfflineBanner />
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-5">
          <Link href="/" className="rounded-xl focus-ring" aria-label="واحة القرآن — الرئيسية">
            <Logo />
          </Link>
          <nav aria-label="التنقل" className="flex items-center gap-1 text-[15px] font-semibold">
            <Link href="/quran" className="hidden rounded-full px-3 py-2 text-muted hover:text-fg sm:inline-block focus-ring">
              القرآن الكريم
            </Link>
            <Link href="/adhkar" className="hidden rounded-full px-3 py-2 text-muted hover:text-fg sm:inline-block focus-ring">
              الأذكار
            </Link>
            <Link href="/today" className="rounded-xl bg-primary px-3 py-2 text-sm text-primary-fg focus-ring sm:px-4">
              ابدأ رحلتك
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
