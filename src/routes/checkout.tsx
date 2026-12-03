import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/lib/cart";
import {
  formatPrice,
  validateCustomerDetails,
  type CustomerDetails,
} from "@/lib/cart-utils";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — QuickBite" },
      {
        name: "description",
        content: "Enter your delivery details to complete your demo QuickBite order.",
      },
      { property: "og:title", content: "Checkout — QuickBite" },
      {
        property: "og:description",
        content: "Enter your delivery details to complete your demo QuickBite order.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

const EMPTY_DETAILS: CustomerDetails = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  notes: "",
};

function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, deliveryFee, total, hydrated, placeDemoOrder } = useCart();
  const [details, setDetails] = useState<CustomerDetails>(EMPTY_DETAILS);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});

  function updateField(field: keyof CustomerDetails, value: string) {
    setDetails((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateCustomerDetails(details);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    placeDemoOrder(details);
    void navigate({ to: "/confirmation" });
  }

  return (
    <div>
      <div className="border-b border-navy-muted bg-navy text-navy-foreground">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <Link
            to="/cart"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-navy-foreground/75 transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Cart
          </Link>
          <h1 className="text-4xl font-semibold text-navy-foreground sm:text-5xl">
            Demo <em className="font-normal italic text-primary">Checkout</em>
          </h1>
          <p className="mt-2.5 text-base text-navy-foreground/75">
            Enter your delivery details to place a demo order. No payment information is required.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        {!hydrated ? (
          <div className="surface-panel p-10 text-center text-muted-foreground">
            Loading checkout...
          </div>
        ) : items.length === 0 ? (
          <div className="surface-panel px-6 py-14 text-center">
            <h2 className="text-2xl font-semibold text-foreground">No items to check out</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Add dishes from our menu before completing your order details.
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link to="/menu">Explore Menu</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
            <form onSubmit={handleSubmit} noValidate className="surface-panel space-y-6 p-6 sm:p-8">
              <h2 className="text-2xl font-semibold text-foreground">Delivery Details</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="fullName">Full name</Label>
                <Input
                  id="fullName"
                  value={details.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="Jordan Rivera"
                  autoComplete="name"
                />
                {errors.fullName && (
                  <p className="text-xs font-medium text-destructive">{errors.fullName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  value={details.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="jordan@example.com"
                  autoComplete="email"
                />
                {errors.email && (
                  <p className="text-xs font-medium text-destructive">{errors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={details.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="(555) 234-5678"
                  autoComplete="tel"
                />
                {errors.phone && (
                  <p className="text-xs font-medium text-destructive">{errors.phone}</p>
                )}
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="address">Street address</Label>
                <Input
                  id="address"
                  value={details.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="742 Evergreen Terrace, Apt 4B"
                  autoComplete="street-address"
                />
                {errors.address && (
                  <p className="text-xs font-medium text-destructive">{errors.address}</p>
                )}
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={details.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="Portland"
                  autoComplete="address-level2"
                />
                {errors.city && (
                  <p className="text-xs font-medium text-destructive">{errors.city}</p>
                )}
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="notes">Delivery notes (optional)</Label>
                <Textarea
                  id="notes"
                  rows={3}
                  value={details.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  placeholder="Gate code, utensils, or drop-off instructions"
                />
              </div>
            </div>

            <div className="rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground">
              Demo checkout only — no payment card is requested or charged.
            </div>

              <Button type="submit" size="lg" className="w-full sm:w-auto">
                <CheckCircle2 className="h-4 w-4" />
                Place Demo Order ({formatPrice(total)})
              </Button>
            </form>

            <aside className="navy-panel p-6 sm:p-7 lg:sticky lg:top-24">
              <h2 className="text-2xl font-semibold text-navy-foreground">Order Summary</h2>
              <ul className="mt-5 divide-y divide-navy-muted">
                {items.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-3.5 text-sm">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-11 w-14 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-navy-foreground">{item.name}</p>
                        <p className="text-xs text-navy-foreground/70">Qty {item.quantity}</p>
                      </div>
                    </div>
                    <span className="shrink-0 font-medium tabular-nums text-navy-foreground">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2.5 border-t border-navy-muted pt-4 text-sm">
                <div className="flex justify-between text-navy-foreground/75">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-navy-foreground">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-navy-foreground/75">
                  <span>Delivery</span>
                  <span className="tabular-nums text-navy-foreground">
                    {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-navy-muted pt-3.5 text-base font-semibold text-navy-foreground">
                  <span>Total</span>
                  <span className="text-2xl tabular-nums text-primary">{formatPrice(total)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}