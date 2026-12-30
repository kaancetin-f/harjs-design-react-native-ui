import assert from "node:assert/strict";
import { test } from "node:test";
import { ringParts } from "./arc.ts";

test("boş ve tam yay parçalara ayrılmaz", () => {
  assert.deepEqual(ringParts(0, 0), { type: "none" });
  assert.deepEqual(ringParts(0, 360), { type: "full" });
});

test("yarımdan uzun yay baştan başlar, sonda biter", () => {
  const parts = ringParts(10, 295);
  assert.deepEqual(parts, { type: "long", halves: [10, 125] });
  // İkinci yarım halka 180 derece sürer ve yayın sonunda biter
  assert.equal(125 + 180, 10 + 295);
});

test("kısa yayda yarım halka pencerenin dışına döner", () => {
  assert.deepEqual(ringParts(90, 45), { type: "short", clip: 90, half: -135 });
  assert.deepEqual(ringParts(0, 180), { type: "short", clip: 0, half: 0 });
});
