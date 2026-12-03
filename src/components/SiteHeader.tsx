import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

export function SiteHeader() {
  const { itemCount, hydrated } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-navy-muted bg-navy/95 text-navy-foreground backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="font-display text-2xl font-semibold tracking-tight text-navy-foreground transition-opacity hover:opacity-90"
        >
          Quick<span className="text-primary">Bite</span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            className="rounded-full px-3 py-1.5 text-sm font-medium text-navy-foreground/80 transition-colors hover:bg-navy-muted hover:text-navy-foreground [&.active]:bg-navy-muted [&.active]:text-navy-foreground"
          >
            Home
          </Link>
          <Link
            to="/menu"
            className="rounded-full px-3 py-1.5 text-sm font-medium text-navy-foreground/80 transition-colors hover:bg-navy-muted hover:text-navy-foreground [&.active]:bg-navy-muted [&.active]:text-navy-foreground"
          >
            Menu
          </Link>
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary-deep"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart</span>
            {hydrated && itemCount > 0 && (
              <span
                data-testid="cart-badge"
                className="inline-flex min-w-5 items-center justify-center rounded-full bg-navy px-1.5 py-0.5 text-xs font-semibold tabular-nums text-navy-foreground"
              >
                {itemCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}