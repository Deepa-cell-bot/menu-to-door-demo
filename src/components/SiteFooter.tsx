import { Link } from "@tanstack/react-router";
import { UtensilsCrossed } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-navy-muted bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 text-navy-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <UtensilsCrossed className="h-4 w-4" />
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight">
                Quick<span className="text-primary">Bite</span>
              </span>
            </Link>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-navy-foreground/70">
              Chef-crafted wood-fired favorites, seared mains, and decadent desserts for effortless
              demo ordering.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-navy-foreground/80">
            <Link to="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <Link to="/menu" className="transition-colors hover:text-primary">
              Full Menu
            </Link>
            <Link to="/cart" className="transition-colors hover:text-primary">
              Shopping Cart
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-navy-muted pt-6 text-xs text-navy-foreground/60 sm:flex-row sm:items-center">
          <p>Demo food ordering platform — no real payments are processed.</p>
          <p>Free delivery on demo orders over $35.</p>
        </div>
      </div>
    </footer>
  );
}