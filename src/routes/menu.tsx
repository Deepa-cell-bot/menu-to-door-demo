import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { DishCard } from "@/components/DishCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  filterMenuItems,
  isMenuCategory,
  MENU_CATEGORIES,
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

  function getCategoryCount(category: MenuCategory) {
    if (category === "All") return MENU_ITEMS.length;
    return MENU_ITEMS.filter((item) => item.category === category).length;
  }

  return (
    <div>
      <div className="border-b border-navy-muted bg-navy text-navy-foreground">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-4xl font-semibold text-navy-foreground sm:text-5xl">
            Our <em className="font-normal italic text-primary">Menu</em>
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-navy-foreground/80">
            Search by dish name or filter by category to build your order. Every dish is prepared
            fresh to order.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="surface-panel -mt-14 flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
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

          <div
            role="tablist"
            aria-label="Food categories"
            className="flex flex-wrap items-center gap-2"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count = getCategoryCount(category);
              return (
                <Button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  variant={active ? "default" : "pill"}
                  size="sm"
                  className="h-9 gap-2 px-4 text-xs font-semibold"
                  onClick={() => setSelectedCategory(category)}
                >
                  <span>{category}</span>
                  <span
                    className={
                      active
                        ? "rounded-full bg-navy/25 px-1.5 py-0.5 text-[11px] tabular-nums"
                        : "rounded-full bg-secondary px-1.5 py-0.5 text-[11px] tabular-nums text-muted-foreground"
                    }
                  >
                    {count}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-muted-foreground">
            Showing {filteredDishes.length} {filteredDishes.length === 1 ? "dish" : "dishes"}
            {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
          </p>
          {(selectedCategory !== "All" || searchQuery.length > 0) && (
            <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
              Clear filters
            </Button>
          )}
        </div>

        {filteredDishes.length === 0 ? (
          <div className="surface-panel mt-6 px-6 py-16 text-center animate-fade-up">
            <h2 className="text-2xl font-semibold text-foreground">No dishes match your search</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Try another dish name or switch back to all categories.
            </p>
            <Button type="button" variant="navy" className="mt-6" onClick={resetFilters}>
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}