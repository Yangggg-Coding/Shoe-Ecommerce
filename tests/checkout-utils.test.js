import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateCartTotals } from "../Script/checkout-utils.js";

const products = [{ Id: 1, price: 180 }];
const cart = [{ productId: 1, size: 42, quantity: 2 }];

test("calculates subtotal, tax, and total in cents", () => {
  assert.deepEqual(calculateCartTotals(cart, products), {
    itemCount: 2,
    subtotalCents: 36000,
    discountCents: 0,
    taxCents: 2700,
    totalCents: 38700,
  });
});

test("applies promo discount before estimating tax", () => {
  assert.deepEqual(
    calculateCartTotals(cart, products, { promoApplied: true }),
    {
      itemCount: 2,
      subtotalCents: 36000,
      discountCents: 3600,
      taxCents: 2430,
      totalCents: 34830,
    },
  );
});
