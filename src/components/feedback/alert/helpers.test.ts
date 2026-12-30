import assert from "node:assert/strict";
import { test } from "node:test";
import { splitEmphasis } from "./helpers.ts";

test("splitEmphasis eşleşen sözcükleri ayırır", () => {
  assert.deepEqual(splitEmphasis("Kayıt silindi", ["Silindi", "kayıt"]), [
    { text: "Kayıt", emphasized: true },
    { text: " ", emphasized: false },
    { text: "silindi", emphasized: true },
  ]);
  assert.deepEqual(splitEmphasis("a.b", ["."]), [
    { text: "a", emphasized: false },
    { text: ".", emphasized: true },
    { text: "b", emphasized: false },
  ]);
  assert.deepEqual(splitEmphasis("düz metin"), [{ text: "düz metin", emphasized: false }]);
});
