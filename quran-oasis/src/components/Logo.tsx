/** شعار واحة القرآن: محراب يحتضن سعفة واحة، وشمس ذهبية صغيرة. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <img src="/icons/icon.svg" alt="" width={48} height={48} className={className + " object-contain"} />
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="text-lg font-bold text-fg">واحة القرآن</span>
          <span className="text-[11px] font-medium tracking-wide text-muted">Quran Oasis</span>
        </span>
      )}
    </span>
  );
}
