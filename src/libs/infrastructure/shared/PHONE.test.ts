import assert from "node:assert/strict";
import { test } from "node:test";
import PHONE from "./PHONE.ts";

test("maske boşluğu silinince önceki rakam silinir", () => {
  assert.equal(PHONE.ReadDigits("+90", "555 123 ", "555 123"), "55512");
  assert.equal(PHONE.ReadDigits("+90", "555 123 4", "555123 4"), "551234");
  assert.equal(PHONE.ReadDigits("+90", "555 123 4", "555 123 "), "555123");
});

test("maskeye sığmayan rakam ve ülke kodu alınmaz", () => {
  assert.equal(PHONE.ReadDigits("+90", "555 123 45 67", "555 123 45 678"), "5551234567");
  assert.equal(PHONE.ReadDigits("+90", "", "+90 555 123 45 67"), "5551234567");
});
