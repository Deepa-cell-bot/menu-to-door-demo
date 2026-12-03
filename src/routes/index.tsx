import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import heroTableImg from "@/assets/hero-table.jpg";
import { DishCard } from "@/components/DishCard";
import { Button } from "@/components/ui/button";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/cart-utils";
import {
  filterMenuItems,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from "@/lib/menu-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QuickBite — Crafted Restaurant Ordering" },
      {
        name: "description",
        content:
          "Discover signature restaurant dishes, filter by category, and place demo orders with QuickBite.",
      },
      { property: "og:title", content: "QuickBite — Crafted Restaurant Ordering" },
      {
        property: "og:description",
        content:
          "Discover signature restaurant dishes, filter by category, and place demo orders with QuickBite.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const BROWSE_CATEGORIES = MENU_CATEGORIES.filter((cat) => cat !== "All");
const CATEGORY_BLURBS: Record<(typeof BROWSE_CATEGORIES)[number], string> = {
  Mains: "Seared fillets & wagyu burgers",
  "Wood-Fired": "Blistered pies & artisan pasta",
  Starters: "Bright plates to share",
  Desserts: "Warm chocolate & espresso",
};

function Index() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>("All");
  const visibleDishes = filterMenuItems(MENU_ITEMS, "", selectedCategory);

  function scrollToMenu(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    document.getElementById("food-menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="bg-background">
      <section className="relative flex min-h-[620px] flex-col justify-between overflow-hidden bg-navy sm:min-h-[680px] lg:min-h-[750px]">
        <img
          src={heroTableImg}
          alt="QuickBite chef-crafted dishes spread across a candlelit restaurant table"
          className="animate-hero-settle absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 pt-20 pb-16 sm:px-6 sm:pt-28 sm:pb-20">
          <div className="max-w-2xl">
            <p className="animate-fade-up text-xs font-semibold tracking-[0.24em] uppercase text-primary">
              Freshly Prepared &amp; Delivered
            </p>
            <h1 className="animate-fade-up mt-4 text-5xl font-semibold leading-[1.03] text-navy-foreground sm:text-6xl lg:text-[4.5rem]">
              Cravings?{" "}
              <em className="font-normal italic text-primary">We&apos;ve Got You Covered!</em>
            </h1>
            <p className="animate-fade-up-delay-1 mt-6 max-w-xl text-lg leading-relaxed text-navy-foreground/90 sm:text-xl">
              Delicious meals, delivered fresh to your doorstep.
            </p>
            <div className="animate-fade-up-delay-2 mt-10 flex flex-wrap items-center gap-4">
              <Button
                asChild
                variant="hero"
                size="lg"
                className="h-13 px-8 text-base font-semibold hover:shadow-[var(--shadow-cta-hover)]"
              >
                <a href="#food-menu" onClick={scrollToMenu}>
                  Explore Menu
                  <ArrowDown className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="heroOutline" size="lg" className="h-13 px-7 text-base">
                <Link to="/cart">View Cart</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-navy-foreground/15 bg-navy/65 backdrop-blur-md">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-4 py-4 text-sm text-navy-foreground/85 sm:grid-cols-3 sm:gap-6 sm:px-6">
            <p>
              <span className="font-semibold text-primary">Made Fresh</span> — Cooked to order in
              our kitchen
            </p>
            <p>
              <span className="font-semibold text-primary">{MENU_ITEMS.length} Dishes</span> —
              Starters, mains, pizzas &amp; desserts
            </p>
            <p>
              <span className="font-semibold text-primary">Free Delivery</span> — On demo orders
              over ${FREE_DELIVERY_THRESHOLD}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border/80 bg-cream-deep/75 py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                Explore by Category
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                Jump directly to the dishes you are craving tonight.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/menu">
                All Categories
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BROWSE_CATEGORIES.map((category) => {
              const categoryItems = MENU_ITEMS.filter((item) => item.category === category);
              const leadDish = categoryItems[0];
              return (
                <Link
                  key={category}
                  to="/menu"
                  search={{ category }}
                  className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[1.375rem] border border-border bg-navy p-5 text-navy-foreground shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[var(--shadow-card-hover)]"
                >
                  {leadDish && (
                    <img
                      src={leadDish.image}
                      alt={`${category} dishes`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                  )}
                  <div className="category-overlay absolute inset-0" />

                  <div className="relative z-10 flex items-end justify-between gap-3">
                    <div>
                      <p className="inline-block rounded-full bg-navy/75 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase text-navy-foreground backdrop-blur-xs">
                        {categoryItems.length} {categoryItems.length === 1 ? "dish" : "dishes"}
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold text-navy-foreground">
                        {category}
                      </h3>
                      <p className="mt-0.5 text-xs text-navy-foreground/85">
                        {CATEGORY_BLURBS[category]}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="food-menu" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Our Food Menu
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Guest favorites straight from our wood-fired oven and grill.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/menu">
              Full Menu &amp; Search
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div
          role="tablist"
          aria-label="Filter homepage menu by category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <Button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                variant={active ? "navy" : "pill"}
                size="sm"
                className="h-9 px-4 text-xs font-semibold"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            );
          })}
        </div>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>
    </div>
  );
}
