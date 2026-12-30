import assert from "node:assert/strict";
import { test } from "node:test";
import { isDismissed, isSwipe, travel } from "./swipe.ts";

test("travel ters yöne çekişi yok sayar", () => {
  assert.equal(travel(["down"], 5, 40), 40);
  assert.equal(travel(["down"], 5, -40), 0);
  assert.equal(travel(["left", "right"], -30, 0), -30);
});

test("isSwipe çapraz hareketi kaydırma saymaz", () => {
  assert.equal(isSwipe(["right"], 20, 4, 8), true);
  assert.equal(isSwipe(["right"], 20, 15, 8), false);
  assert.equal(isSwipe(["right"], 6, 0, 8), false);
});

test("isDismissed uzak ya da hızlı çekişte kapatır", () => {
  assert.equal(isDismissed(["down"], { dx: 0, dy: 100, vx: 0, vy: 0 }, 80), true);
  assert.equal(isDismissed(["down"], { dx: 0, dy: 20, vx: 0, vy: 0.9 }, 80), true);
  assert.equal(isDismissed(["down"], { dx: 0, dy: 20, vx: 0, vy: 0.1 }, 80), false);
  assert.equal(isDismissed(["down"], { dx: 0, dy: 20, vx: 0, vy: -0.9 }, 80), false);
});
