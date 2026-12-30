import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanDecimal, convertToUpperCase, formatTyped, getSeparators } from "./helpers.ts";

const tr = { group: ".", decimal: "," };

test("büyük harf dönüşümü Türkçe harfleri sadeleştirir", () => {
  assert.equal(convertToUpperCase("ığüşöç iI"), "IGUSOC II");
});

test("ayırıcılar dile göre okunur", () => {
  assert.deepEqual(getSeparators("tr-TR"), tr);
  assert.deepEqual(getSeparators("en-US"), { group: ",", decimal: "." });
});

test("cleanDecimal rakam dışını ve fazla ayırıcıyı atar", () => {
  assert.equal(cleanDecimal("-12a,3,4", ","), "-12,34");
  assert.equal(cleanDecimal("1-2", ","), "12");
  assert.equal(cleanDecimal("5,", ","), "5,");
});

test("formatTyped yazmayı bozmadan gruplar", () => {
  assert.deepEqual(formatTyped("1234567", tr, 2), { text: "1.234.567", raw: "1234567" });
  assert.deepEqual(formatTyped("1.234,", tr, 2), { text: "1.234,", raw: "1234" });
  assert.deepEqual(formatTyped("1,05", tr, 2), { text: "1,05", raw: "1.05" });
  assert.deepEqual(formatTyped("1,059", tr, 2), { text: "1,05", raw: "1.05" });
  assert.deepEqual(formatTyped(",5", tr, 2), { text: "0,5", raw: "0.5" });
  assert.deepEqual(formatTyped("007", tr, 2), { text: "7", raw: "7" });
  assert.deepEqual(formatTyped("", tr, 2), { text: "", raw: "" });
});
