import assert from "node:assert/strict";
import { test } from "node:test";
import { itemSide } from "./helpers.ts";

test("itemSide dönüşümlü düzende yan değiştirir, öğenin kendi yanı önceliklidir", () => {
  assert.equal(itemSide(undefined, 0), "end");
  assert.equal(itemSide("start", 3), "start");
  assert.deepEqual([itemSide("alternate", 0), itemSide("alternate", 1)], ["end", "start"]);
  assert.equal(itemSide("alternate", 1, "end"), "end");
});
