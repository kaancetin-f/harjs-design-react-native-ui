import assert from "node:assert/strict";
import { test } from "node:test";
import { canCreate, filterOptions, toggleAll, toggleOption } from "./helpers.ts";

const options = [
  { value: 1, text: "İstanbul" },
  { value: 2, text: "Isparta" },
  { value: 3, text: "Ankara" },
];
const [istanbul, isparta, ankara] = options;

test("arama Türkçe harf farkını yok sayar", () => {
  assert.deepEqual(filterOptions(options, "IST"), [istanbul]);
  assert.deepEqual(filterOptions(options, " is "), [istanbul, isparta]);
  assert.deepEqual(filterOptions(options, "  "), options);
});

test("yeni seçenek yalnız metin listede yoksa önerilir", () => {
  assert.equal(canCreate(options, "ankara "), false);
  assert.equal(canCreate(options, "Ank"), true);
  assert.equal(canCreate(options, " "), false);
});

test("toggleOption ekler ve çıkarır", () => {
  assert.deepEqual(toggleOption([ankara], istanbul), [ankara, istanbul]);
  assert.deepEqual(toggleOption([ankara, istanbul], { ...ankara }), [istanbul]);
});

test("toggleAll yalnız görünen seçenekleri etkiler", () => {
  assert.deepEqual(toggleAll([ankara], [istanbul, isparta]), [ankara, istanbul, isparta]);
  assert.deepEqual(toggleAll([ankara, istanbul, isparta], [istanbul, isparta]), [ankara]);
});
