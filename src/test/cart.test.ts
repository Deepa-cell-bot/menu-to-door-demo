import { describe, expect, it } from "vitest";
import {
  addItemToCartList,
  calculateDeliveryFee,
  calculateSubtotal,
  calculateTotal,
  FREE_DELIVERY_THRESHOLD,
  getCartItemCount,
  MAX_ITEM_QUANTITY,
  removeItemFromCartList,
  STANDARD_DELIVERY_FEE,
  updateItemQuantityInList,
  validateCustomerDetails,
  type CartItem,
} from "@/lib/cart-utils";

const burger: Omit<CartItem, "quantity"> = {
  id: "truffle-burger",
  name: "Truffle Brioche Burger",
  price: 18.5,
  image: "/burger.jpg",
  category: "Mains",
};

const tiramisu: Omit<CartItem, "quantity"> = {
  id: "espresso-tiramisu",
  name: "Espresso Tiramisu",
  price: 11.0,
  image: "/tiramisu.jpg",
  category: "Desserts",
};

describe("cart calculations and mutations", () => {
  it("adds a new item with quantity 1 and increments duplicates", () => {
    const first = addItemToCartList([], burger);
    expect(first).toHaveLength(1);
    expect(first[0]?.quantity).toBe(1);

    const second = addItemToCartList(first, burger);
    expect(second).toHaveLength(1);
    expect(second[0]?.quantity).toBe(2);
  });

  it("increases, decreases, clamps, and removes items cleanly", () => {
    let items = addItemToCartList([], burger);
    items = updateItemQuantityInList(items, burger.id, 3);
    expect(items[0]?.quantity).toBe(3);

    items = updateItemQuantityInList(items, burger.id, MAX_ITEM_QUANTITY + 10);
    expect(items[0]?.quantity).toBe(MAX_ITEM_QUANTITY);

    items = updateItemQuantityInList(items, burger.id, 0);
    expect(items).toHaveLength(0);

    const twoItems = addItemToCartList(addItemToCartList([], burger), tiramisu);
    const remaining = removeItemFromCartList(twoItems, burger.id);
    expect(remaining.map((entry) => entry.id)).toEqual([tiramisu.id]);
  });

  it("calculates subtotal, delivery fee threshold, and total accurately", () => {
    expect(calculateDeliveryFee(0)).toBe(0);
    expect(calculateDeliveryFee(FREE_DELIVERY_THRESHOLD - 0.01)).toBe(STANDARD_DELIVERY_FEE);
    expect(calculateDeliveryFee(FREE_DELIVERY_THRESHOLD)).toBe(0);

    const smallCart = addItemToCartList([], burger);
    expect(calculateSubtotal(smallCart)).toBe(18.5);
    expect(calculateTotal(smallCart)).toEqual({
      subtotal: 18.5,
      deliveryFee: STANDARD_DELIVERY_FEE,
      total: 22.49,
    });

    const freeDeliveryCart = updateItemQuantityInList(smallCart, burger.id, 2);
    expect(getCartItemCount(freeDeliveryCart)).toBe(2);
    expect(calculateTotal(freeDeliveryCart)).toEqual({
      subtotal: 37,
      deliveryFee: 0,
      total: 37,
    });
  });

  it("validates checkout customer details", () => {
    const invalid = validateCustomerDetails({
      fullName: "A",
      email: "bad-email",
      phone: "123",
      address: "12",
      city: "",
      notes: "",
    });
    expect(invalid.fullName).toBeDefined();
    expect(invalid.email).toBeDefined();
    expect(invalid.phone).toBeDefined();
    expect(invalid.address).toBeDefined();
    expect(invalid.city).toBeDefined();

    const valid = validateCustomerDetails({
      fullName: "Maya Lin",
      email: "maya@example.com",
      phone: "(555) 234-5678",
      address: "418 Harbor Avenue",
      city: "Seattle",
      notes: "Ring doorbell",
    });
    expect(Object.keys(valid)).toHaveLength(0);
  });
});