import assert from "node:assert/strict";
import { test } from "node:test";
import { indicatorRect } from "./helpers.ts";

test("gösterge seçeneğin üstüne oturur", () => {
  const track = { width: 212, height: 44 };
  assert.deepEqual(indicatorRect(0, 3, track, 4, 2), { x: 4, y: 4, width: 200 / 3, height: 36 });
  assert.deepEqual(indicatorRect(1, 2, { width: 210, height: 36 }, 4, 2), { x: 106, y: 4, width: 100, height: 28 });
});

test("seçenek yokken ve ölçü gelmeden bozuk değer üretmez", () => {
  assert.equal(indicatorRect(-1, 0, { width: 0, height: 44 }, 4, 2).width, 0);
});
