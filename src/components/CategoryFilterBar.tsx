import { CakeSlice, Flame, LayoutGrid, Salad, UtensilsCrossed } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<MenuCategory, typeof LayoutGrid> = {
  All: LayoutGrid,
  Mains: UtensilsCrossed,
  "Wood-Fired": Flame,
  Starters: Salad,
  Desserts: CakeSlice,
};

function getCategoryCount(category: MenuCategory) {
  if (category === "All") return MENU_ITEMS.length;
  return MENU_ITEMS.filter((item) => item.category === category).length;
}

interface CategoryFilterBarProps {
  selectedCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
  ariaLabel?: string;
  className?: string;
}

export function CategoryFilterBar({
  selectedCategory,
  onSelectCategory,
  ariaLabel = "Food categories",
  className,
}: CategoryFilterBarProps) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn("flex flex-wrap items-center gap-2 sm:gap-2.5", className)}
    >
      {MENU_CATEGORIES.map((category) => {
        const active = selectedCategory === category;
        const Icon = CATEGORY_ICONS[category];
        const count = getCategoryCount(category);

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelectCategory(category)}
            className={cn(
              "group inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-4 sm:py-2.5 sm:text-sm",
              active
                ? "border-primary bg-primary text-primary-foreground shadow-[var(--shadow-cta)]"
                : "border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-primary/50 hover:bg-accent/70",
            )}
          >
            <Icon
              className={cn(
                "h-3.5 w-3.5 transition-colors sm:h-4 sm:w-4",
                active ? "text-primary-foreground" : "text-primary",
              )}
            />
            <span>{category}</span>
            <span
              className={cn(
                "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors",
                active
                  ? "bg-navy/25 text-primary-foreground"
                  : "bg-secondary text-muted-foreground group-hover:bg-card group-hover:text-foreground",
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}