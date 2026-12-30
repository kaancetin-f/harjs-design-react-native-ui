import assert from "node:assert/strict";
import { test } from "node:test";
import { hostOf } from "./stack.ts";
import type { OverlayEntry } from "./stack.ts";

const modal: OverlayEntry = { id: "modal", hosts: ["confirm", "toast"] };
const confirm: OverlayEntry = { id: "confirm", layer: "confirm", hosts: ["confirm", "toast"] };
const outside: OverlayEntry = { id: "outside", hosts: [] };

test("pencere yokken katmanlar kökte çizilir", () => {
  assert.equal(hostOf([], "toast"), undefined);
});

test("bildirim en üstteki pencerede, onay kendi penceresinin altındakinde çizilir", () => {
  assert.equal(hostOf([modal, confirm], "toast"), "confirm");
  assert.equal(hostOf([modal, confirm], "confirm"), "modal");
  assert.equal(hostOf([confirm], "confirm"), undefined);
});

test("provider'ın dışındaki pencere katmanı çizemez, atlanır", () => {
  assert.equal(hostOf([modal, outside], "toast"), "modal");
});
