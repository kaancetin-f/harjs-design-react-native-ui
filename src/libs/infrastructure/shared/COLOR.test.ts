import assert from "node:assert/strict";
import { test } from "node:test";
import COLOR from "./COLOR.ts";

test("Alpha rengi verilen yüzdeyle saydamlaştırır", () => {
  assert.equal(COLOR.Alpha("#3b82f6", 8), "#3b82f614");
  assert.equal(COLOR.Alpha("#000000", 0), "#00000000");
  assert.equal(COLOR.Alpha("#ffffff80", 50), "#ffffff40");
});

test("Overlay saydam katmanı zemine oturtur", () => {
  assert.equal(COLOR.Overlay("#00000080", "#ffffff"), "#7f7f7f");
  assert.equal(COLOR.Overlay("#ff000000", "#123456"), "#123456");
  assert.equal(COLOR.Overlay("#ff0000", "#123456"), "#ff0000");
});
