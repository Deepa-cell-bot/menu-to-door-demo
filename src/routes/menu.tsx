import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { CategoryFilterBar } from "@/components/CategoryFilterBar";
import { DishCard } from "@/components/DishCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/cart-utils";
import {
  filterMenuItems,
  isMenuCategory,
  MENU_ITEMS,
  type MenuCategory,
} from "@/lib/menu-data";

interface MenuSearch {
  category?: MenuCategory;
}

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>): MenuSearch => {
    if (isMenuCategory(search["category"])) {
      return { category: search["category"] };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "Food Menu — QuickBite" },
      {
        name: "description",
        content: "Browse QuickBite's full menu, search dishes by name, and filter by category.",
      },
      { property: "og:title", content: "Food Menu — QuickBite" },
      {
        property: "og:description",
        content: "Browse QuickBite's full menu, search dishes by name, and filter by category.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { category: initialCategory } = Route.useSearch();
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>(initialCategory ?? "All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setSelectedCategory(initialCategory ?? "All");
  }, [initialCategory]);

  const filteredDishes = filterMenuItems(MENU_ITEMS, searchQuery, selectedCategory);

  function resetFilters() {
    setSearchQuery("");
    setSelectedCategory("All");
  }

  return (
    <div>
      <div className="border-b border-navy-muted bg-navy text-navy-foreground">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16 sm:pb-24">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-primary">
            Freshly Prepared Menu
          </p>
          <h1 className="text-4xl font-semibold text-navy-foreground sm:text-5xl">
            Our <em className="font-normal italic text-primary">Menu</em>
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-navy-foreground/80">
            Search by dish name or browse by category to build your order. Free delivery on demo
            orders over ${FREE_DELIVERY_THRESHOLD}.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="surface-panel -mt-12 space-y-5 p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes by name..."
                aria-label="Search food items by name"
                className="h-11 rounded-full border-border bg-background pr-10 pl-11"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <p className="text-sm font-medium text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredDishes.length}</span>{" "}
                {filteredDishes.length === 1 ? "dish" : "dishes"}
                {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
              </p>
              {(selectedCategory !== "All" || searchQuery.length > 0) && (
                <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
                  Clear filters
                </Button>
              )}
            </div>
          </div>

          <div className="border-t border-border/75 pt-4">
            <CategoryFilterBar
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              ariaLabel="Food categories"
            />
          </div>
        </div>

        {filteredDishes.length === 0 ? (
          <div className="surface-panel mt-8 px-6 py-16 text-center animate-fade-up">
            <h2 className="text-2xl font-semibold text-foreground">No dishes match your search</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Try another dish name or switch back to all categories.
            </p>
            <Button type="button" variant="default" className="mt-6" onClick={resetFilters}>
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}