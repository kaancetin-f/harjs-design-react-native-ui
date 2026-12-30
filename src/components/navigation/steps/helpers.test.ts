import assert from "node:assert/strict";
import { test } from "node:test";
import { clampStep, getStepPressAction, getStepStatus } from "./helpers.ts";

test("clampStep adımı sınırlar içinde tutar", () => {
  assert.equal(clampStep(5, 3), 2);
  assert.equal(clampStep(-1, 3), 0);
  assert.equal(clampStep(NaN, 3), 0);
  assert.equal(clampStep(1, 0), 0);
});

test("getStepStatus", () => {
  assert.deepEqual(
    [0, 1, 2].map((index) => getStepStatus(1, index)),
    ["completed", "in-progress", "pending"],
  );
});

test("doğrulama varken adım atlanamaz, geri dönülebilir", () => {
  const rules = { hasValidation: true };
  assert.equal(getStepPressAction(2, 1, rules), "validate");
  assert.equal(getStepPressAction(3, 1, rules), "blocked");
  assert.equal(getStepPressAction(0, 1, rules), "commit");
  assert.equal(getStepPressAction(1, 1, rules), "ignore");
  assert.equal(getStepPressAction(3, 1, { hasValidation: false }), "commit");
  assert.equal(getStepPressAction(0, 1, { hasValidation: false, isAutomatic: true }), "blocked");
});
