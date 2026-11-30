/** شعار واحة القرآن: محراب يحتضن سعفة واحة، وشمس ذهبية صغيرة. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <img src="/icons/icon.svg" alt="" width={48} height={48} className={className + " object-contain"} />
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="oasis-brand inline-flex items-center gap-2">
      <LogoMark />
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="brand-ar text-base font-extrabold text-fg sm:text-lg">واحة القرآن</span>
          <span className="brand-en text-[10px] font-semibold tracking-wide text-muted">Quran Oasis</span>
        </span>
      )}
    </span>
  );
}
