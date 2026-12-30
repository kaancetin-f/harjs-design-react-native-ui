import assert from "node:assert/strict";
import { test } from "node:test";
import { columnWidth, defined, parseColumns, placeCells, resolveSpan } from "./helpers.ts";

test("resolveSpan pencereye uyan en geniş kırılımı seçer", () => {
  assert.equal(resolveSpan({ xs: 12, md: 6 }, 390), 12);
  assert.equal(resolveSpan({ xs: 12, md: 6 }, 1024), 6);
  assert.equal(resolveSpan({ md: 6 }, 390), undefined);
  assert.equal(resolveSpan(4, 390), 4);
});

test("columnWidth payı yüzdeye çevirir, boyutsuz sütun dar pencerede tam satır olur", () => {
  assert.deepEqual(columnWidth(6, 6, 390), { width: "50%" });
  assert.deepEqual(columnWidth(undefined, undefined, 390), { width: "100%" });
  assert.deepEqual(columnWidth(undefined, undefined, 800), { flexGrow: 1, flexShrink: 1, flexBasis: 0 });
});

test("parseColumns sayıyı ve fr paylarını okur", () => {
  assert.deepEqual(parseColumns(3), [1, 1, 1]);
  assert.deepEqual(parseColumns("1fr 2fr"), [1, 2]);
  assert.deepEqual(parseColumns(0), [1]);
});

test("placeCells sığmayan hücreyi alt satıra alır, kalan sütunları boş bırakır", () => {
  assert.deepEqual(placeCells([2, 2], [1, 1, 1]), [
    [
      { index: 0, span: 2, weight: 2 },
      { index: null, span: 1, weight: 1 },
    ],
    [
      { index: 1, span: 2, weight: 2 },
      { index: null, span: 1, weight: 1 },
    ],
  ]);
  assert.deepEqual(placeCells(["full", 1, 1], [1, 2]).length, 2);
  assert.deepEqual(placeCells([], [1]), []);
});

test("defined tanımsız alanları atar", () => {
  assert.deepEqual(defined({ gap: 0, width: undefined }), { gap: 0 });
});
