import { products } from "../Data/data.js";
import { readJSON, writeJSON } from "./storage.js";

const CART_KEY = "cart";
const LEGACY_CART_KEY = "addtocart";
const productById = new Map(products.map((product) => [product.Id, product]));

function getVariant(productId, size) {
  const product = productById.get(Number(productId));
  return product?.variants.find((variant) => variant.size === Number(size));
}

function normalizeCart(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  const normalized = [];
  value.forEach((line) => {
    if (!line || typeof line !== "object") {
      return;
    }

    const productId = Number(line.productId);
    const size = Number(line.size);
    const quantity = Number(line.quantity);
    const variant = getVariant(productId, size);
    if (!variant || !Number.isInteger(quantity) || quantity <= 0) {
      return;
    }

    const existing = normalized.find(
      (item) => item.productId === productId && item.size === size,
    );
    if (existing) {
      existing.quantity = Math.min(variant.stock, existing.quantity + quantity);
    } else {
      normalized.push({
        productId,
        size,
        quantity: Math.min(variant.stock, quantity),
      });
    }
  });

  return normalized.filter((line) => line.quantity > 0);
}

function loadCart() {
  const storedCart = readJSON(CART_KEY, null);
  if (storedCart !== null) {
    if (Array.isArray(storedCart)) {
      const normalized = normalizeCart(storedCart);
      if (JSON.stringify(normalized) !== JSON.stringify(storedCart)) {
        writeJSON(CART_KEY, normalized);
      }
      return normalized;
    }

    console.warn('Ignoring malformed "cart" data in local storage.');
  }

  const legacyCart = readJSON(LEGACY_CART_KEY, []);
  if (!Array.isArray(legacyCart)) {
    console.warn('Ignoring malformed "addtocart" data in local storage.');
    return [];
  }

  const legacySizes = readJSON("cartSizes", {});
  const migrationLines = legacyCart.map((productId) => ({
    productId: Number(productId),
    size: Number(legacySizes?.[productId]) || 42,
    quantity: 1,
  }));
  const migrated = normalizeCart(migrationLines);
  if (legacyCart.length > 0 || storedCart !== null) {
    writeJSON(CART_KEY, migrated);
  }
  return migrated;
}

export const cart = loadCart();

export function saveCart() {
  writeJSON(CART_KEY, cart);
  updateCartCounts();
  window.dispatchEvent(new CustomEvent("cartchange"));
}

export function addToCart(productId, size = 42, quantity = 1) {
  const normalizedProductId = Number(productId);
  const normalizedSize = Number(size);
  const normalizedQuantity = Number(quantity);
  const variant = getVariant(normalizedProductId, normalizedSize);
  if (
    !variant ||
    !Number.isInteger(normalizedQuantity) ||
    normalizedQuantity < 1
  ) {
    return 0;
  }

  let line = cart.find(
    (item) =>
      item.productId === normalizedProductId && item.size === normalizedSize,
  );
  const currentQuantity = line?.quantity || 0;
  const addedQuantity = Math.min(
    normalizedQuantity,
    variant.stock - currentQuantity,
  );
  if (addedQuantity <= 0) {
    return 0;
  }

  if (line) {
    line.quantity += addedQuantity;
  } else {
    line = {
      productId: normalizedProductId,
      size: normalizedSize,
      quantity: addedQuantity,
    };
    cart.push(line);
  }

  saveCart();
  return addedQuantity;
}

export function setCartQuantity(productId, size, quantity) {
  const line = cart.find(
    (item) =>
      item.productId === Number(productId) && item.size === Number(size),
  );
  if (!line) {
    return;
  }

  const normalizedQuantity = Number(quantity);
  const variant = getVariant(productId, size);
  if (!Number.isInteger(normalizedQuantity) || normalizedQuantity <= 0) {
    cart.splice(cart.indexOf(line), 1);
  } else {
    line.quantity = Math.min(normalizedQuantity, variant.stock);
  }
  saveCart();
}

export function clearCart() {
  cart.splice(0, cart.length);
  saveCart();
}

export function getCartItemCount() {
  return cart.reduce((total, line) => total + line.quantity, 0);
}

export function getCartQuantity(productId, size) {
  return (
    cart.find(
      (line) =>
        line.productId === Number(productId) && line.size === Number(size),
    )?.quantity || 0
  );
}

export function updateCartCounts() {
  document.querySelectorAll(".js-cart-count").forEach((countElement) => {
    countElement.textContent = String(getCartItemCount());
    countElement.setAttribute(
      "aria-label",
      `${getCartItemCount()} items in cart`,
    );
  });
}

updateCartCounts();
window.addEventListener("cartchange", updateCartCounts);
window.addEventListener("storage", (event) => {
  if (event.key === CART_KEY) {
    const latestCart = normalizeCart(readJSON(CART_KEY, []));
    cart.splice(0, cart.length, ...latestCart);
    updateCartCounts();
  }
});
