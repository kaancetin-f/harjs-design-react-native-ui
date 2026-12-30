import assert from "node:assert/strict";
import { test } from "node:test";
import { arrowOffset, placeBeside, placeMenu } from "./position.ts";

const base = {
  panel: { width: 200, height: 100 },
  viewport: { width: 400, height: 800 },
  insets: { top: 50, right: 0, bottom: 30, left: 0 },
  gap: 8,
};

test("placeBeside istenen yana ortalar", () => {
  const trigger = { x: 180, y: 400, width: 40, height: 40 };
  assert.deepEqual(placeBeside("bottom", { ...base, trigger }), { top: 448, left: 100, side: "bottom" });
  assert.deepEqual(placeBeside("top", { ...base, trigger }), { top: 292, left: 100, side: "top" });
});

test("placeBeside sığmazsa karşıya geçer ve kenar payını korur", () => {
  const trigger = { x: 0, y: 700, width: 40, height: 40 };
  assert.deepEqual(placeBeside("bottom", { ...base, trigger }), { top: 592, left: 10, side: "top" });
  // Sağda ve solda yer yoktur; en geniş yan yukarıdır
  const wide = { x: 100, y: 500, width: 200, height: 40 };
  assert.equal(placeBeside("left", { ...base, trigger: wide }).side, "top");
});

test("çentik payı boşluktan düşülür", () => {
  const trigger = { x: 180, y: 140, width: 40, height: 40 };
  assert.equal(placeBeside("top", { ...base, trigger }).side, "bottom");
});

test("placeMenu ekranın yarısına göre yön ve hiza seçer", () => {
  assert.deepEqual(placeMenu({ ...base, trigger: { x: 20, y: 100, width: 40, height: 40 } }), {
    top: 148,
    left: 20,
    side: "bottom",
  });
  assert.deepEqual(placeMenu({ ...base, trigger: { x: 340, y: 600, width: 40, height: 40 } }), {
    top: 492,
    left: 180,
    side: "top",
  });
});

test("arrowOffset tetikleyicinin ortasını gösterir, köşeye taşmaz", () => {
  const panel = { width: 200, height: 100 };
  const placement = { top: 448, left: 100, side: "bottom" } as const;
  assert.equal(arrowOffset({ x: 180, y: 400, width: 40, height: 40 }, panel, placement), 100);
  assert.equal(arrowOffset({ x: 80, y: 400, width: 20, height: 40 }, panel, placement), 12);
});
