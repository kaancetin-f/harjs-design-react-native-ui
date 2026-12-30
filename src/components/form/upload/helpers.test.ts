import assert from "node:assert/strict";
import { test } from "node:test";
import { formatFileSize, getFileError, getFileState, mergeFiles } from "./helpers.ts";

const file = (name: string, size = 10, type?: string) => ({ uri: `file:///${name}`, name, size, type });

test("boyuta göre birim seçilir", () => {
  assert.equal(formatFileSize(512), "512 B");
  assert.equal(formatFileSize(1536), "1.50 KB");
  assert.equal(formatFileSize(3 * 1024 * 1024), "3.0 MB");
});

test("tür verilmediyse uzantıdan bulunur", () => {
  const rules = { allowedTypes: ["image/png" as const], maxSize: 1 };
  assert.equal(getFileError(file("a.PNG"), rules), undefined);
  assert.equal(getFileError(file("a.pdf"), rules), "type");
  assert.equal(getFileError(file("a.bin", 1, "image/png"), rules), undefined);
  assert.equal(getFileError(file("a.png", 2 * 1024 * 1024), rules), "size");
  assert.equal(getFileError({ uri: "x", name: "a.png" }, rules), undefined);
});

test("mergeFiles aynı dosyayı atlar, tekli seçimde listeyi değiştirir", () => {
  const [a, b] = [file("a"), file("b")];
  assert.deepEqual(mergeFiles([a], [file("a", 99), b, b], true), [a, b]);
  assert.deepEqual(mergeFiles([a], [b, a], false), [b]);
  assert.equal(getFileState("uploading", "size"), "error");
  assert.equal(getFileState(undefined, undefined), "ready");
});

test("aynı adlı farklı dosya sıra numarasıyla eklenir", () => {
  const added = mergeFiles([file("a.png")], [{ uri: "file:///2/a.png", name: "a.png" }], true);
  assert.deepEqual(
    added.map(({ name }) => name),
    ["a.png", "a (1).png"],
  );
});
