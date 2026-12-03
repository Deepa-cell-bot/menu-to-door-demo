import { Link } from "@tanstack/react-router";
import { ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/cart-utils";

export function SiteHeader() {
  const { itemCount, subtotal, hydrated } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-navy-muted bg-navy/95 text-navy-foreground backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:h-[4.5rem] sm:gap-4 sm:px-6">
        <Link
          to="/"
          className="group inline-flex shrink-0 items-center gap-2 text-navy-foreground transition-opacity hover:opacity-95 sm:gap-2.5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[var(--shadow-cta)] transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9">
            <UtensilsCrossed className="h-4 w-4" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
            Quick<span className="text-primary">Bite</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-0.5 sm:gap-2">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            className="rounded-full px-2.5 py-1.5 text-sm font-medium text-navy-foreground/80 transition-colors hover:bg-navy-muted/80 hover:text-navy-foreground sm:px-3.5 sm:py-2 [&.active]:bg-navy-muted [&.active]:text-navy-foreground"
          >
            Home
          </Link>
          <Link
            to="/menu"
            className="rounded-full px-2.5 py-1.5 text-sm font-medium text-navy-foreground/80 transition-colors hover:bg-navy-muted/80 hover:text-navy-foreground sm:px-3.5 sm:py-2 [&.active]:bg-navy-muted [&.active]:text-navy-foreground"
          >
            Menu
          </Link>
          <Link
            to="/cart"
            className="ml-0.5 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-cta)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-deep sm:ml-1 sm:gap-2 sm:px-4 sm:py-2"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart</span>
            {hydrated && itemCount > 0 && (
              <>
                <span
                  data-testid="cart-badge"
                  className="inline-flex min-w-5 items-center justify-center rounded-full bg-navy px-1.5 py-0.5 text-xs font-semibold tabular-nums text-navy-foreground"
                >
                  {itemCount}
                </span>
                <span className="hidden border-l border-primary-foreground/30 pl-2 text-xs font-semibold tabular-nums sm:inline">
                  {formatPrice(subtotal)}
                </span>
              </>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}