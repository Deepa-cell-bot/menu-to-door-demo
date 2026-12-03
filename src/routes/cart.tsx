import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { formatPrice, FREE_DELIVERY_THRESHOLD } from "@/lib/cart-utils";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — QuickBite" },
      {
        name: "description",
        content: "Review your selected dishes, adjust quantities, and proceed to demo checkout.",
      },
      { property: "og:title", content: "Your Cart — QuickBite" },
      {
        property: "og:description",
        content: "Review your selected dishes, adjust quantities, and proceed to demo checkout.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    hydrated,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <div>
      <div className="border-b border-navy-muted bg-navy text-navy-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 py-12 sm:px-6 sm:py-14">
          <div>
            <h1 className="text-4xl font-semibold text-navy-foreground sm:text-5xl">
              Your <em className="font-normal italic text-primary">Cart</em>
            </h1>
            <p className="mt-2.5 text-base text-navy-foreground/75">
              {hydrated && itemCount > 0
                ? `${itemCount} ${itemCount === 1 ? "dish" : "dishes"} ready for checkout.`
                : "Adjust quantities or remove dishes before placing your demo order."}
            </p>
          </div>
          {hydrated && items.length > 0 && (
            <Button
              type="button"
              variant="navyOutline"
              size="sm"
              onClick={clearCart}
            >
              Clear cart
            </Button>
          )}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        {!hydrated ? (
          <div className="surface-panel p-10 text-center text-muted-foreground">
            Loading your cart...
          </div>
        ) : items.length === 0 ? (
          <div className="surface-panel flex flex-col items-center px-6 py-16 text-center animate-fade-up">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-primary">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold text-foreground">Your cart is empty</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Explore our wood-fired pizzas, signature mains, and desserts to start building your
              meal.
            </p>
            <Button asChild size="lg" className="mt-7">
              <Link to="/menu">
                Browse the Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="surface-panel group flex flex-col gap-4 p-4 transition-all duration-200 hover:border-primary/35 hover:shadow-[var(--shadow-card-hover)] sm:flex-row sm:items-center sm:gap-5 sm:p-5"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted sm:w-32 sm:shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-1 min-w-0">
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-primary">
                      {item.category}
                    </span>
                    <h2 className="text-xl font-semibold leading-snug text-foreground">
                      {item.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {formatPrice(item.price)} each
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-border/70 pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
                    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/90 p-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full hover:bg-card"
                        onClick={() => decreaseQuantity(item.id)}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </Button>
                      <span className="min-w-7 text-center text-sm font-semibold tabular-nums text-foreground">
                        {item.quantity}
                      </span>
                      <Button
                        type="button"
                        variant="navy"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() => increaseQuantity(item.id)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                    </div>

                    <p className="min-w-20 text-right text-lg font-semibold tabular-nums text-foreground">
                      {formatPrice(item.price * item.quantity)}
                    </p>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            <aside className="navy-panel p-6 sm:p-7 lg:sticky lg:top-24">
              <h2 className="text-2xl font-semibold text-navy-foreground">Order Summary</h2>

              <div className="mt-5 rounded-2xl border border-navy-muted bg-navy-soft p-4">
                <div className="flex items-center gap-2.5 text-xs font-medium text-navy-foreground/90">
                  {remainingForFreeDelivery > 0 ? (
                    <>
                      <Truck className="h-4 w-4 shrink-0 text-primary" />
                      <span>
                        Add{" "}
                        <strong className="font-semibold text-primary">
                          {formatPrice(remainingForFreeDelivery)}
                        </strong>{" "}
                        more for free delivery
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      <span>Free delivery unlocked on your order</span>
                    </>
                  )}
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-navy-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
                    style={{ width: `${freeDeliveryProgress}%` }}
                  />
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between text-navy-foreground/75">
                  <span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
                  <span className="font-medium tabular-nums text-navy-foreground">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-navy-foreground/75">
                  <span>Delivery</span>
                  <span className="font-medium tabular-nums text-navy-foreground">
                    {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-navy-muted pt-4 text-base font-semibold text-navy-foreground">
                  <span>Total</span>
                  <span data-testid="cart-total" className="text-2xl tabular-nums text-primary">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <Button asChild size="lg" className="w-full">
                  <Link to="/checkout">
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="navyOutline" className="w-full">
                  <Link to="/menu">Continue Browsing</Link>
                </Button>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}