import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroTableImg from "@/assets/hero-table.jpg";
import { DishCard } from "@/components/DishCard";
import { Button } from "@/components/ui/button";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/lib/menu-data";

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

const FEATURED_DISHES = MENU_ITEMS.filter((item) => item.featured);
const BROWSE_CATEGORIES = MENU_CATEGORIES.filter((cat) => cat !== "All");

function Index() {
  return (
    <div>
      <section className="relative flex min-h-[560px] items-center overflow-hidden bg-navy sm:min-h-[620px] lg:min-h-[660px]">
        <img
          src={heroTableImg}
          alt="QuickBite chef-crafted dishes spread across a candlelit restaurant table"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <div className="max-w-2xl animate-fade-up">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-primary">
              Chef-Crafted Kitchen
            </p>
            <h1 className="mt-4 text-5xl font-semibold leading-[1.05] text-navy-foreground sm:text-6xl lg:text-7xl">
              Restaurant plates, ordered in moments.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-foreground/85">
              Explore wood-fired favorites, seared mains, and decadent desserts crafted fresh for
              your table.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild variant="hero" size="lg">
                <Link to="/menu">
                  Explore Menu
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg">
                <Link to="/cart">View Cart</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Signature Dishes
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Guest favorites straight from our wood-fired oven and grill.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/menu">
              Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_DISHES.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>

      <section className="bg-navy py-16 text-navy-foreground sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold text-navy-foreground sm:text-4xl">
                Explore by Category
              </h2>
              <p className="mt-2 text-base text-navy-foreground/75">
                Jump directly to the dishes you are craving tonight.
              </p>
            </div>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BROWSE_CATEGORIES.map((category) => {
              const count = MENU_ITEMS.filter((item) => item.category === category).length;
              return (
                <Link
                  key={category}
                  to="/menu"
                  search={{ category }}
                  className="group flex items-center justify-between rounded-2xl border border-navy-muted bg-navy-muted/60 px-6 py-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/70 hover:bg-navy-muted"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-navy-foreground">{category}</h3>
                    <p className="mt-1 text-sm text-navy-foreground/70">{count} dishes</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-primary transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
