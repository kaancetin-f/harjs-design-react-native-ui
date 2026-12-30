import assert from "node:assert/strict";
import { test } from "node:test";
import { trackGeometry } from "./helpers.ts";

test("trackGeometry halkayı kutunun içinde tutar", () => {
  const { center, radius } = trackGeometry(20, 2);
  assert.equal(center, 10);
  assert.equal(radius, 9);
  assert.equal(center + radius + 2 / 2, 20);
});

test("trackGeometry çevrenin 295 derecesini boyar", () => {
  const { radius, dash } = trackGeometry(24, 2);
  const circumference = 2 * Math.PI * radius;
  assert.ok(Math.abs(dash[0] + dash[1] - circumference) < 1e-9);
  assert.ok(Math.abs(dash[0] / circumference - 295 / 360) < 1e-9);
});
