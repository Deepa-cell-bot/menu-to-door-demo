import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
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

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold text-foreground sm:text-5xl">Your Cart</h1>
          <p className="mt-2 text-base text-muted-foreground">
            Adjust quantities or remove dishes before placing your demo order.
          </p>
        </div>
        {hydrated && items.length > 0 && (
          <Button type="button" variant="ghost" size="sm" onClick={clearCart}>
            Clear cart
          </Button>
        )}
      </div>

      {!hydrated ? (
        <div className="surface-panel p-10 text-center text-muted-foreground">
          Loading your cart...
        </div>
      ) : items.length === 0 ? (
        <div className="surface-panel flex flex-col items-center px-6 py-16 text-center animate-fade-up">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h2 className="mt-5 text-2xl font-semibold text-foreground">Your cart is empty</h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Explore our wood-fired pizzas, signature mains, and desserts to start building your
            meal.
          </p>
          <Button asChild size="lg" className="mt-7">
            <Link to="/menu">Browse the Menu</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={item.id}
                className="surface-panel flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-28 w-full rounded-xl object-cover sm:h-24 sm:w-28 sm:shrink-0"
                />
                <div className="flex flex-1 flex-col gap-1">
                  <h2 className="text-lg font-semibold text-foreground">{item.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {formatPrice(item.price)} each
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary p-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-full"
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

                  <p className="min-w-18 text-right text-base font-semibold tabular-nums text-foreground">
                    {formatPrice(item.price * item.quantity)}
                  </p>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <aside className="surface-panel p-6 lg:sticky lg:top-24">
            <h2 className="text-2xl font-semibold text-foreground">Order Summary</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-medium tabular-nums text-foreground">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Delivery</span>
                <span className="font-medium tabular-nums text-foreground">
                  {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                </span>
              </div>
              {remainingForFreeDelivery > 0 && (
                <p className="rounded-xl bg-accent px-3 py-2 text-xs text-accent-foreground">
                  Add {formatPrice(remainingForFreeDelivery)} more for free delivery.
                </p>
              )}
              <div className="flex items-center justify-between border-t border-border pt-4 text-base font-semibold text-foreground">
                <span>Total</span>
                <span data-testid="cart-total" className="text-xl tabular-nums text-primary">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Button asChild size="lg" className="w-full">
                <Link to="/checkout">
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link to="/menu">Continue Browsing</Link>
              </Button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}