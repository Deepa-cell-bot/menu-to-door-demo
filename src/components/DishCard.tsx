import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/cart-utils";

export interface DishCardItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export function DishCard({ dish }: { dish: DishCardItem }) {
  const { items, addItem, increaseQuantity, decreaseQuantity } = useCart();
  const inCart = items.find((entry) => entry.id === dish.id);

  function handleAdd() {
    addItem({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      category: dish.category,
    });
    toast.success(`Added ${dish.name} to your cart`);
  }

  return (
    <article className="dish-card group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="dish-image-scrim pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-navy-foreground backdrop-blur-sm">
          {dish.category}
        </span>
        {inCart && (
          <span className="absolute top-3 right-3 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold tabular-nums text-primary-foreground shadow-[var(--shadow-cta)]">
            {inCart.quantity} in cart
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold leading-snug text-foreground transition-colors duration-200 group-hover:text-primary">
            {dish.name}
          </h3>
        </div>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {dish.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/75 pt-4">
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight tabular-nums text-foreground">
              {formatPrice(dish.price)}
            </span>
          </div>

          {inCart ? (
            <div className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/90 p-1 shadow-xs">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full hover:bg-card"
                onClick={() => decreaseQuantity(dish.id)}
                aria-label={`Decrease quantity of ${dish.name}`}
              >
                <Minus className="h-3.5 w-3.5" />
              </Button>
              <span className="min-w-6 text-center text-sm font-semibold tabular-nums text-foreground">
                {inCart.quantity}
              </span>
              <Button
                type="button"
                variant="default"
                size="icon"
                className="h-8 w-8 rounded-full shadow-none hover:translate-y-0"
                onClick={() => increaseQuantity(dish.id)}
                aria-label={`Increase quantity of ${dish.name}`}
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              variant="default"
              size="sm"
              className="h-9 px-4 font-semibold"
              onClick={handleAdd}
            >
              <Plus className="h-4 w-4" />
              Add to cart
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}