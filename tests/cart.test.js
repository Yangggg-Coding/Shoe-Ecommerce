import assert from "node:assert/strict";
import { test } from "node:test";

class MemoryStorage {
  values = new Map();

  getItem(key) {
    return this.values.has(key) ? this.values.get(key) : null;
  }

  setItem(key, value) {
    this.values.set(key, String(value));
  }
}

globalThis.localStorage = new MemoryStorage();
globalThis.document = {
  querySelectorAll: () => [],
};
globalThis.window = {
  addEventListener: () => {},
  dispatchEvent: () => {},
};
globalThis.CustomEvent = class CustomEvent {
  constructor(type) {
    this.type = type;
  }
};

localStorage.setItem("addtocart", JSON.stringify([1, 1, 1]));
localStorage.setItem("cartSizes", JSON.stringify({ 1: "41" }));

const {
  addToCart,
  cart,
  clearCart,
  getCartItemCount,
  setCartQuantity,
} = await import("../Script/cart.js?cart-tests");
const { products } = await import("../Data/data.js");

test("migrates the old product-id cart and size into quantity lines", () => {
  assert.deepEqual(cart, [{ productId: 1, size: 41, quantity: 3 }]);
  assert.equal(getCartItemCount(), 3);
  assert.deepEqual(JSON.parse(localStorage.getItem("cart")), cart);
});

test("keeps sizes separate and enforces the variant stock limit", () => {
  assert.equal(addToCart(1, 41, 5), 2);
  assert.equal(addToCart(1, 42, 2), 2);
  assert.equal(addToCart(1, 41, 1), 0);
  assert.deepEqual(cart, [
    { productId: 1, size: 41, quantity: 5 },
    { productId: 1, size: 42, quantity: 2 },
  ]);
  assert.equal(getCartItemCount(), 7);
});

test("removes a size line at zero and ignores invalid product or size inputs", () => {
  setCartQuantity(1, 41, 0);
  assert.deepEqual(cart, [{ productId: 1, size: 42, quantity: 2 }]);
  assert.equal(addToCart(999, 42), 0);
  assert.equal(addToCart(1, 99), 0);
  clearCart();
  assert.deepEqual(cart, []);
});

test("exports numeric prices and size-level sample inventory", () => {
  assert.equal(typeof products[0].price, "number");
  assert.deepEqual(products[0].variants[0], { size: 39, stock: 5 });
});
