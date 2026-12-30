import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getCellText,
  getColumnValue,
  getColumnWidths,
  getSelectionState,
  matchesSearch,
  nextSortDirection,
  sortRows,
} from "./helpers.ts";

type Row = { name: string; age: number | null; team?: { title: string } };

const data: Row[] = [
  { name: "Çağla", age: 31, team: { title: "B" } },
  { name: "Deniz", age: null, team: { title: "C" } },
  { name: "Can", age: 24, team: { title: "A" } },
];
const names = (rows: Row[]) => rows.map((row) => row.name);

test("iç içe alan okunur", () => {
  assert.equal(getColumnValue(data[0], { field: "team", nestedKey: "title" }), "B");
  assert.equal(getColumnValue({ name: "x", age: 1 } as Row, { field: "team", nestedKey: "title" }), undefined);
});

test("hücre metni: boş, boolean ve nesne değerler yazılmaz", () => {
  assert.deepEqual(
    [0, "a", null, true, {}].map((value) => getCellText(value)),
    ["0", "a", "", "", ""],
  );
});

test("arama Türkçe i farkını yok sayar", () => {
  assert.equal(matchesSearch(["İSTANBUL", 12], "istanbul", "tr"), true);
  assert.equal(matchesSearch(["Ankara", 12], "12"), true);
  assert.equal(matchesSearch(["Ankara"], "  "), true);
  assert.equal(matchesSearch(["Ankara"], "x"), false);
});

test("sıralama artan, azalan, kapalı döner", () => {
  assert.deepEqual(
    [undefined, "asc", "desc"].map((item) => nextSortDirection(item as "asc")),
    ["asc", "desc", null],
  );
});

test("metin yerele göre, boş değer sonda sıralanır", () => {
  assert.deepEqual(names(sortRows(data, { key: "name", direction: "asc" }, [], "tr")), ["Can", "Çağla", "Deniz"]);
  assert.deepEqual(names(sortRows(data, { key: "age", direction: "asc" }, [])), ["Can", "Çağla", "Deniz"]);
  assert.deepEqual(names(sortRows(data, { key: "age", direction: "desc" }, [])), ["Çağla", "Can", "Deniz"]);
  assert.deepEqual(
    names(sortRows(data, { key: "team", direction: "asc" }, [{ key: { field: "team", nestedKey: "title" } }])),
    ["Can", "Çağla", "Deniz"],
  );
  assert.equal(sortRows(data, undefined, []), data);
});

test("seçim durumu kilitli satırları saymaz", () => {
  const rows = [
    { key: "1", disabled: false },
    { key: "2", disabled: false },
    { key: "3", disabled: true },
  ];
  assert.equal(getSelectionState(rows, new Set()), "none");
  assert.equal(getSelectionState(rows, new Set(["1"])), "some");
  assert.equal(getSelectionState(rows, new Set(["1", "2"])), "all");
  assert.equal(getSelectionState(rows, new Set(["3", "9"])), "none");
});

test("boşluk genişliği verilmemiş sütunlara dağılır", () => {
  assert.deepEqual(getColumnWidths([100, undefined, undefined], 500, 150), [100, 200, 200]);
  assert.deepEqual(getColumnWidths([100, 100], 300, 150), [150, 150]);
  assert.deepEqual(getColumnWidths([100, undefined], 200, 150), [100, 150]);
});
