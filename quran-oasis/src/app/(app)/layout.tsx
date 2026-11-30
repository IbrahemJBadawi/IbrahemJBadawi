import { AppHeader, BottomNav } from "@/components/layout/AppChrome";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppHeader />
      <main id="main" className="oasis-app-main mx-auto w-full max-w-6xl px-3 pb-28 pt-4 sm:px-5 sm:pt-6 xl:pb-16">
        {children}
      </main>
      <BottomNav />
    </>
  );
}
