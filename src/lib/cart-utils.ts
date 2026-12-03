export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
}

export interface PlacedOrder {
  orderNumber: string;
  placedAt: string;
  items: CartItem[];
  customer: CustomerDetails;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export const FREE_DELIVERY_THRESHOLD = 35;
export const STANDARD_DELIVERY_FEE = 3.99;
export const MAX_ITEM_QUANTITY = 20;

export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatPrice(value: number): string {
  return `$${roundCurrency(value).toFixed(2)}`;
}

export function calculateSubtotal(items: CartItem[]): number {
  return roundCurrency(items.reduce((sum, item) => sum + item.price * item.quantity, 0));
}

export function calculateDeliveryFee(subtotal: number): number {
  if (subtotal <= 0 || subtotal >= FREE_DELIVERY_THRESHOLD) return 0;
  return STANDARD_DELIVERY_FEE;
}

export function calculateTotal(items: CartItem[]): {
  subtotal: number;
  deliveryFee: number;
  total: number;
} {
  const subtotal = calculateSubtotal(items);
  const deliveryFee = calculateDeliveryFee(subtotal);
  return { subtotal, deliveryFee, total: roundCurrency(subtotal + deliveryFee) };
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function addItemToCartList(
  items: CartItem[],
  item: Omit<CartItem, "quantity">,
): CartItem[] {
  const existing = items.find((entry) => entry.id === item.id);
  if (existing) {
    return items.map((entry) =>
      entry.id === item.id
        ? { ...entry, quantity: Math.min(MAX_ITEM_QUANTITY, entry.quantity + 1) }
        : entry,
    );
  }
  return [...items, { ...item, quantity: 1 }];
}

export function updateItemQuantityInList(
  items: CartItem[],
  id: string,
  nextQuantity: number,
): CartItem[] {
  if (!Number.isFinite(nextQuantity) || nextQuantity <= 0) {
    return items.filter((entry) => entry.id !== id);
  }
  const clamped = Math.min(MAX_ITEM_QUANTITY, Math.floor(nextQuantity));
  return items.map((entry) => (entry.id === id ? { ...entry, quantity: clamped } : entry));
}

export function removeItemFromCartList(items: CartItem[], id: string): CartItem[] {
  return items.filter((entry) => entry.id !== id);
}

export function validateCustomerDetails(
  details: CustomerDetails,
): Partial<Record<keyof CustomerDetails, string>> {
  const errors: Partial<Record<keyof CustomerDetails, string>> = {};
  if (details.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  const phoneDigits = details.phone.replace(/\D/g, "");
  if (phoneDigits.length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (details.address.trim().length < 5) {
    errors.address = "Please enter a street address.";
  }
  if (details.city.trim().length < 2) {
    errors.city = "Please enter your city.";
  }
  return errors;
}