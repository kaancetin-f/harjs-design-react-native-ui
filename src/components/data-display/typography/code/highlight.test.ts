import assert from "node:assert/strict";
import { test } from "node:test";
import { highlight, registerHighlighter } from "./highlight.ts";

const text = (code: string, lang?: string) =>
  highlight(code, lang)
    .map((token) => token.value)
    .join("");

test("parçalar birleşince kaynak kodu verir", () => {
  const code = 'const a = <Button size="md" onPress={() => save(1)}>Kaydet & çık</Button>; // not';
  assert.equal(text(code), code);
  assert.equal(text('npm i "a" # yorum', "bash"), 'npm i "a" # yorum');
});

test("anahtar kelime, metin ve etiket ayrı türdedir", () => {
  const tokens = highlight('const a = "b"; <View />');
  const kindOf = (value: string) => tokens.find((token) => token.value === value)?.kind;
  assert.equal(kindOf("const"), "keyword");
  assert.equal(kindOf('"b"'), "string");
  assert.equal(kindOf("View"), "tag");
});

test("registerHighlighter yeni dil ekler", () => {
  registerHighlighter("Custom", (code) => [{ kind: "comment", value: code }]);
  assert.deepEqual(highlight("x", "custom"), [{ kind: "comment", value: "x" }]);
});
