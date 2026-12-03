import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  addItemToCartList,
  calculateTotal,
  getCartItemCount,
  removeItemFromCartList,
  updateItemQuantityInList,
  type CartItem,
  type CustomerDetails,
  type PlacedOrder,
} from "./cart-utils";

const CART_STORAGE_KEY = "quickbite_cart_v1";
const ORDER_STORAGE_KEY = "quickbite_last_order_v1";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  hydrated: boolean;
  lastOrder: PlacedOrder | null;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  placeDemoOrder: (customer: CustomerDetails) => PlacedOrder;
}

const CartContext = createContext<CartContextValue | null>(null);

function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        typeof entry === "object" &&
        entry !== null &&
        typeof entry.id === "string" &&
        typeof entry.name === "string" &&
        typeof entry.price === "number" &&
        Number.isFinite(entry.price) &&
        entry.price > 0 &&
        typeof entry.image === "string" &&
        typeof entry.category === "string" &&
        typeof entry.quantity === "number" &&
        Number.isInteger(entry.quantity) &&
        entry.quantity > 0,
    );
  } catch {
    return [];
  }
}

function parseStoredOrder(raw: string | null): PlacedOrder | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const candidate = parsed as Partial<PlacedOrder>;
    if (
      typeof candidate.orderNumber !== "string" ||
      typeof candidate.placedAt !== "string" ||
      !Array.isArray(candidate.items) ||
      typeof candidate.customer !== "object" ||
      candidate.customer === null ||
      typeof candidate.total !== "number"
    ) {
      return null;
    }
    return candidate as PlacedOrder;
  } catch {
    return null;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [lastOrder, setLastOrder] = useState<PlacedOrder | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY)));
    setLastOrder(parseStoredOrder(window.localStorage.getItem(ORDER_STORAGE_KEY)));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback((item: Omit<CartItem, "quantity">) => {
    setItems((prev) => addItemToCartList(prev, item));
  }, []);

  const increaseQuantity = useCallback((id: string) => {
    setItems((prev) => {
      const target = prev.find((entry) => entry.id === id);
      if (!target) return prev;
      return updateItemQuantityInList(prev, id, target.quantity + 1);
    });
  }, []);

  const decreaseQuantity = useCallback((id: string) => {
    setItems((prev) => {
      const target = prev.find((entry) => entry.id === id);
      if (!target) return prev;
      return updateItemQuantityInList(prev, id, target.quantity - 1);
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => removeItemFromCartList(prev, id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const placeDemoOrder = useCallback(
    (customer: CustomerDetails): PlacedOrder => {
      const totals = calculateTotal(items);
      const orderCode = String(Math.floor(100000 + Math.random() * 900000));
      const order: PlacedOrder = {
        orderNumber: `QB-${orderCode}`,
        placedAt: new Date().toISOString(),
        items: items.map((entry) => ({ ...entry })),
        customer: {
          fullName: customer.fullName.trim(),
          email: customer.email.trim(),
          phone: customer.phone.trim(),
          address: customer.address.trim(),
          city: customer.city.trim(),
          notes: customer.notes.trim(),
        },
        ...totals,
      };
      setLastOrder(order);
      setItems([]);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([]));
      }
      return order;
    },
    [items],
  );

  const value = useMemo<CartContextValue>(() => {
    const totals = calculateTotal(items);
    return {
      items,
      itemCount: getCartItemCount(items),
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      hydrated,
      lastOrder,
      addItem,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      clearCart,
      placeDemoOrder,
    };
  }, [
    items,
    hydrated,
    lastOrder,
    addItem,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    placeDemoOrder,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}