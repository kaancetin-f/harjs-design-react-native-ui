import assert from "node:assert/strict";
import { test } from "node:test";
import { toUpper, tracking } from "./helpers.ts";

test("toUpper yalnız düz metni büyütür", () => {
  assert.equal(toUpper("kaydet", true), "KAYDET");
  assert.equal(toUpper("kaydet", false), "kaydet");
  assert.equal(toUpper(12, true), 12);
});

test("tracking oranı font boyutuyla çarpar", () => {
  assert.equal(tracking(20, -0.02), -0.4);
  assert.equal(tracking(14, 0), 0);
});
