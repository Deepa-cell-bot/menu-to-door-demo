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
      <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold leading-snug text-foreground">{dish.name}</h3>
          <span className="shrink-0 text-base font-semibold tabular-nums text-primary">
            {formatPrice(dish.price)}
          </span>
        </div>

        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{dish.description}</p>

        <div className="flex items-center justify-between gap-3 pt-2">
          <span className="text-xs font-medium tracking-wide uppercase text-muted-foreground">
            {dish.category}
          </span>

          {inCart ? (
            <div className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary p-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-full"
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
                variant="navy"
                size="icon"
                className="h-7 w-7 rounded-full"
                onClick={() => increaseQuantity(dish.id)}
                aria-label={`Increase quantity of ${dish.name}`}
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : (
            <Button type="button" variant="navy" size="sm" onClick={handleAdd}>
              <Plus className="h-3.5 w-3.5" />
              Add to cart
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}