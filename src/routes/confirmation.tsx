import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/cart-utils";

export const Route = createFileRoute("/confirmation")({
  head: () => ({
    meta: [
      { title: "Order Confirmed — QuickBite" },
      {
        name: "description",
        content: "Your demo QuickBite order has been received. Review your order confirmation.",
      },
      { property: "og:title", content: "Order Confirmed — QuickBite" },
      {
        property: "og:description",
        content: "Your demo QuickBite order has been received. Review your order confirmation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConfirmationPage,
});

function ConfirmationPage() {
  const { lastOrder, hydrated } = useCart();

  if (!hydrated) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="surface-panel p-10 text-center text-muted-foreground">
          Loading order confirmation...
        </div>
      </section>
    );
  }

  if (!lastOrder) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="surface-panel flex flex-col items-center px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary">
            <UtensilsCrossed className="h-6 w-6" />
          </div>
          <h1 className="mt-5 text-3xl font-semibold text-foreground">No recent order found</h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Place a demo order from our menu to view your confirmation details here.
          </p>
          <Button asChild size="lg" className="mt-7">
            <Link to="/menu">Explore the Menu</Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)] animate-fade-up">
        <div className="bg-navy px-6 py-10 text-center text-navy-foreground sm:px-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h1 className="mt-5 text-4xl font-semibold text-navy-foreground">Order Confirmed</h1>
          <p className="mt-2 text-sm text-navy-foreground/80">
            Thank you, {lastOrder.customer.fullName}. Our kitchen has received your demo order.
          </p>
          <p
            data-testid="order-number"
            className="mt-4 inline-block rounded-full border border-primary/50 bg-navy-muted px-4 py-1.5 text-sm font-semibold tracking-wide text-navy-foreground"
          >
            Order #{lastOrder.orderNumber}
          </p>
        </div>

        <div className="space-y-8 p-6 sm:p-10">
          <div className="grid gap-6 border-b border-border pb-6 sm:grid-cols-2">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Delivering To</h2>
              <p className="mt-2 text-sm text-foreground">{lastOrder.customer.fullName}</p>
              <p className="text-sm text-muted-foreground">
                {lastOrder.customer.address}, {lastOrder.customer.city}
              </p>
              {lastOrder.customer.notes && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Note: {lastOrder.customer.notes}
                </p>
              )}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Contact Details</h2>
              <p className="mt-2 text-sm text-muted-foreground">{lastOrder.customer.email}</p>
              <p className="text-sm text-muted-foreground">{lastOrder.customer.phone}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                Demo order — no payment was charged.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">Items Ordered</h2>
            <ul className="mt-4 divide-y divide-border">
              {lastOrder.items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-4 py-3 text-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.quantity} × {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold tabular-nums text-foreground">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="tabular-nums text-foreground">
                  {formatPrice(lastOrder.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery</span>
                <span className="tabular-nums text-foreground">
                  {lastOrder.deliveryFee === 0 ? "Free" : formatPrice(lastOrder.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-base font-semibold text-foreground">
                <span>Total</span>
                <span className="text-xl tabular-nums text-primary">
                  {formatPrice(lastOrder.total)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="lg">
              <Link to="/menu">Order More Food</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}