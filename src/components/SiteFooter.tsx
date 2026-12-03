export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-navy-muted bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight text-navy-foreground">
            Quick<span className="text-primary">Bite</span>
          </p>
          <p className="mt-1 text-sm text-navy-foreground/75">
            Chef-crafted dishes prepared fresh for demo ordering.
          </p>
        </div>
        <p className="text-xs text-navy-foreground/65">
          Demo food ordering platform — no real payments are processed.
        </p>
      </div>
    </footer>
  );
}