import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveColors, touchSlop } from "./helpers.ts";

const role = {
  solid: "solid",
  solidPressed: "solidPressed",
  tone: "tone",
  border: "border",
  a0: "a0",
  a12: "a12",
  subtle: "subtle",
  subtlePressed: "subtlePressed",
  subtleText: "subtleText",
};
const tones = {
  onSolid: "onSolid",
  borderSubtle: "borderSubtle",
  iconPrimary: "iconPrimary",
  iconSecondary: "iconSecondary",
};

test("filled basılıyken koyu tona geçer", () => {
  assert.equal(resolveColors("filled", "primary", role, tones, false).background, "solid");
  assert.equal(resolveColors("filled", "primary", role, tones, true).background, "solidPressed");
});

test("çerçeve yalnız çerçeveli varyantlarda görünür", () => {
  assert.equal(resolveColors("outlined", "blue", role, tones, false).border, "border");
  assert.equal(resolveColors("dashed", "blue", role, tones, false).border, "border");
  assert.equal(resolveColors("borderless", "blue", role, tones, false).border, "transparent");
  assert.equal(resolveColors("surface", "blue", role, tones, false).border, "borderSubtle");
  assert.equal(resolveColors("surface-borderless", "blue", role, tones, false).border, "transparent");
});

test("nötr ikon ikincil renktedir, yalnız borderless basılıyken koyulaşır", () => {
  assert.equal(resolveColors("outlined", "gray", role, tones, true).icon, "iconSecondary");
  assert.equal(resolveColors("borderless", "gray", role, tones, false).icon, "iconSecondary");
  assert.equal(resolveColors("borderless", "gray", role, tones, true).icon, "iconPrimary");
  assert.equal(resolveColors("borderless", "red", role, tones, true).icon, "tone");
});

test("touchSlop küçük butonları 44'e tamamlar", () => {
  assert.equal(touchSlop(24, 44), 10);
  assert.equal(touchSlop(36, 44), 4);
  assert.equal(touchSlop(44, 44), 0);
  assert.equal(touchSlop(60, 44), 0);
});

test("beyaz dolu butonun metni zeminden ayrışır", () => {
  assert.equal(resolveColors("filled", "white", { ...role, onSolid: "dark" }, tones, false).text, "dark");
  assert.equal(resolveColors("filled", "blue", role, tones, false).text, tones.onSolid);
});
