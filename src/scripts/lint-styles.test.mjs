import assert from "node:assert/strict";
import { test } from "node:test";
import { findRawValues } from "./lint-styles.rules.mjs";

const count = (source) => findRawValues(source).length;

test("ham ölçü ve renkleri bulur", () => {
  assert.equal(count("padding: 14,"), 1);
  assert.equal(count("minHeight: 40,"), 1);
  assert.equal(count("borderTopLeftRadius: 6"), 1);
  assert.equal(count('color: "#333"'), 1);
  assert.equal(count('backgroundColor: "red"'), 1);
  assert.equal(count('fontWeight: "600"'), 1);
});

test("token, birimsiz değer, sıfır ve açıklama serbesttir", () => {
  assert.equal(count("padding: space[14],"), 0);
  assert.equal(count("flex: 1, opacity: 0.5, aspectRatio: 1"), 0);
  assert.equal(count("margin: 0,"), 0);
  assert.equal(count('borderColor: "transparent"'), 0);
  assert.equal(count("// padding: 14"), 0);
  assert.equal(count("/* color: '#333' */"), 0);
});
