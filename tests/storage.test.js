import assert from "node:assert/strict";
import { test } from "node:test";
import { readJSON, readWishlist } from "../Script/storage.js";

class MemoryStorage {
  values = new Map();

  getItem(key) {
    return this.values.has(key) ? this.values.get(key) : null;
  }
}

test("uses a fallback when stored JSON is malformed", () => {
  globalThis.localStorage = new MemoryStorage();
  localStorage.values.set("broken", "{not-json");

  assert.deepEqual(readJSON("broken", []), []);
});

test("filters and deduplicates wishlist IDs against current products", () => {
  globalThis.localStorage = new MemoryStorage();
  localStorage.values.set("wishlist", JSON.stringify([1, "2", 2, 999, "bad"]));

  assert.deepEqual(readWishlist(new Set([1, 2, 3])), [1, 2]);
});
