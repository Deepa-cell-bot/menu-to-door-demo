import { Link } from "@tanstack/react-router";
import { ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/cart-utils";

export function SiteHeader() {
  const { itemCount, subtotal, hydrated } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-navy-muted/90 bg-navy/95 text-navy-foreground shadow-sm backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:h-[4.75rem] sm:gap-4 sm:px-6">
        <Link
          to="/"
          className="group inline-flex shrink-0 items-center gap-2.5 text-navy-foreground transition-opacity hover:opacity-95"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[var(--shadow-cta)] transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10">
            <UtensilsCrossed className="h-4 w-4" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
              Quick<span className="text-primary">Bite</span>
            </span>
            <span className="hidden text-[10px] font-medium tracking-[0.2em] uppercase text-navy-foreground/55 sm:block">
              Fresh Kitchen
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-1.5 sm:gap-3">
          <div className="flex items-center rounded-full border border-navy-muted bg-navy-soft/80 p-1">
            <Link
              to="/"
              activeOptions={{ exact: true }}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-navy-foreground/80 transition-all duration-200 hover:text-navy-foreground sm:px-4 sm:text-sm [&.active]:bg-navy-foreground [&.active]:text-navy [&.active]:font-semibold"
            >
              Home
            </Link>
            <Link
              to="/menu"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-navy-foreground/80 transition-all duration-200 hover:text-navy-foreground sm:px-4 sm:text-sm [&.active]:bg-navy-foreground [&.active]:text-navy [&.active]:font-semibold"
            >
              Menu
            </Link>
          </div>

          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-[var(--shadow-cta)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-[var(--shadow-cta-hover)] sm:gap-2 sm:px-4.5 sm:py-2.5 sm:text-sm"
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
                <span className="hidden border-l border-primary-foreground/30 pl-2 text-xs font-semibold tabular-nums md:inline">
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