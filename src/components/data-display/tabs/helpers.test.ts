import assert from "node:assert/strict";
import { test } from "node:test";
import { clampIndex, scrollOffset } from "./helpers.ts";

test("clampIndex sırayı listenin içinde tutar", () => {
  assert.equal(clampIndex(5, 3), 2);
  assert.equal(clampIndex(-1, 3), 0);
  assert.equal(clampIndex(2, 0), 0);
});

test("scrollOffset yalnız görünmeyen sekme için kaydırma verir", () => {
  assert.equal(scrollOffset(100, 80, 0, 300), undefined);
  assert.equal(scrollOffset(280, 80, 0, 300), 60);
  assert.equal(scrollOffset(40, 80, 100, 300), 40);
  assert.equal(scrollOffset(40, 80, 0, 0), undefined);
});
