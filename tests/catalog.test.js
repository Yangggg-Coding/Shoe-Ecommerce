import assert from "node:assert/strict";
import { test } from "node:test";
import { searchProducts } from "../Script/catalog.js";

const products = [
  {
    Name: "Runner One",
    Brand: "Stride",
    Category: "Running",
    Gender: "Unisex",
  },
  { Name: "Court Low", Brand: "Step", Category: "Lifestyle", Gender: "Women" },
];

test("searches product name, brand, category, and audience case-insensitively", () => {
  assert.deepEqual(searchProducts(products, " STRIDE "), [products[0]]);
  assert.deepEqual(searchProducts(products, "women"), [products[1]]);
  assert.deepEqual(searchProducts(products, ""), products);
});
