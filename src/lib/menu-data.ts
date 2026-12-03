import truffleBurgerImg from "@/assets/dish-truffle-burger.jpg";
import margheritaPizzaImg from "@/assets/dish-margherita-pizza.jpg";
import searedSalmonImg from "@/assets/dish-seared-salmon.jpg";
import spicyRigatoniImg from "@/assets/dish-spicy-rigatoni.jpg";
import crispyCalamariImg from "@/assets/dish-crispy-calamari.jpg";
import burrataSaladImg from "@/assets/dish-burrata-salad.jpg";
import tiramisuImg from "@/assets/dish-tiramisu.jpg";
import lavaCakeImg from "@/assets/dish-lava-cake.jpg";
import type { DishCardItem } from "@/components/DishCard";

export const MENU_CATEGORIES = ["All", "Mains", "Wood-Fired", "Starters", "Desserts"] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export interface MenuItem extends DishCardItem {
  category: Exclude<MenuCategory, "All">;
  featured?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  { id: "truffle-burger", name: "Truffle Brioche Burger", description: "Double seared wagyu patty, aged cheddar, caramelized onions, and garlic aioli.", price: 18.5, category: "Mains", image: truffleBurgerImg, featured: true },
  { id: "wood-fired-margherita", name: "Wood-Fired Margherita", description: "Blistered sourdough crust, San Marzano tomatoes, buffalo mozzarella, and sweet basil.", price: 16.0, category: "Wood-Fired", image: margheritaPizzaImg, featured: true },
  { id: "citrus-seared-salmon", name: "Citrus Seared Salmon", description: "Crispy-skin Atlantic salmon glazed in saffron herb butter with charred broccolini.", price: 24.0, category: "Mains", image: searedSalmonImg, featured: true },
  { id: "spicy-vodka-rigatoni", name: "Spicy Vodka Rigatoni", description: "Silky Calabrian chili tomato cream tossed with rigatoni, torn burrata, and Parmigiano.", price: 19.5, category: "Wood-Fired", image: spicyRigatoniImg, featured: true },
  { id: "crispy-calamari", name: "Crispy Lemon Calamari", description: "Lightly dusted tender calamari served with charred lemon and smoked paprika aioli.", price: 14.0, category: "Starters", image: crispyCalamariImg },
  { id: "heirloom-burrata", name: "Heirloom Burrata Salad", description: "Creamy burrata over heirloom tomatoes, roasted peaches, basil oil, and sourdough crostini.", price: 15.0, category: "Starters", image: burrataSaladImg },
  { id: "espresso-tiramisu", name: "Espresso Tiramisu", description: "Whipped mascarpone layered with espresso-soaked sponge and rich dark cocoa.", price: 11.0, category: "Desserts", image: tiramisuImg },
  { id: "molten-lava-cake", name: "Molten Orange Lava Cake", description: "Warm dark chocolate cake with a flowing center, vanilla bean ice cream, and candied zest.", price: 12.5, category: "Desserts", image: lavaCakeImg },
];

export function isMenuCategory(value: unknown): value is MenuCategory {
  return typeof value === "string" && (MENU_CATEGORIES as readonly string[]).includes(value);
}

export function filterMenuItems(
  items: MenuItem[],
  searchQuery: string,
  category: MenuCategory,
): MenuItem[] {
  const normalized = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesSearch = normalized.length === 0 || item.name.toLowerCase().includes(normalized);
    return matchesCategory && matchesSearch;
  });
}