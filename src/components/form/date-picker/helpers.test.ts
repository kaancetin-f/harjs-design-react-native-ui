import assert from "node:assert/strict";
import { test } from "node:test";
import {
  clampToMin,
  getMinTime,
  getShortcut,
  isShortcutDisabled,
  snapTime,
  getWeeks,
  parseValue,
  shiftMonth,
  toDisplay,
  toValue,
} from "./helpers.ts";

const day = (year: number, month: number, date: number) => ({ year, month, day: date });

test("değer okunur ve aynı biçimde yazılır", () => {
  const iso = "2026-03-05T14:30:00.000Z";
  assert.equal(toValue(parseValue(iso, "datetime"), "datetime"), iso);
  assert.equal(toValue(parseValue(iso, "date"), "date"), "2026-03-05T00:00:00.000Z");
  assert.equal(toValue(parseValue("2026-03-05", "date"), "date"), "2026-03-05T00:00:00.000Z");
  assert.equal(toValue(parseValue("9:05", "time"), "time"), "09:05");
  assert.equal(toValue(parseValue(iso, "time"), "time"), "14:30");
  assert.equal(toValue(parseValue("abc", "date"), "date"), "");
  assert.equal(toValue(parseValue("", "time"), "time"), "");
});

test("görünen metin", () => {
  assert.equal(toDisplay(parseValue("2026-03-05T14:30", "datetime"), "datetime"), "05.03.2026 14:30");
  assert.equal(toDisplay(parseValue("2026-03-05T14:30", "date"), "date"), "05.03.2026");
});

test("ay çizelgesi pazartesiyle başlar", () => {
  const march = getWeeks(2026, 2);
  assert.equal(march.length, 6);
  assert.deepEqual(march[0], [null, null, null, null, null, null, day(2026, 2, 1)]);
  assert.deepEqual(march[5].slice(0, 3), [day(2026, 2, 30), day(2026, 2, 31), null]);
  assert.equal(getWeeks(2027, 1).length, 4);
  assert.deepEqual(shiftMonth({ year: 2026, month: 0 }, -1), { year: 2025, month: 11 });
});

test("sınır günü ve saati düzeltir", () => {
  const min = { day: day(2026, 2, 5), time: { hours: 10, minutes: 30 } };
  const early = { day: day(2026, 2, 1), time: { hours: 23, minutes: 0 } };
  assert.deepEqual(clampToMin(early, min, "datetime"), min);
  const same = { day: day(2026, 2, 5), time: { hours: 9, minutes: 0 } };
  assert.deepEqual(clampToMin(same, min, "datetime"), min);
  const later = { day: day(2026, 2, 6), time: { hours: 9, minutes: 0 } };
  assert.deepEqual(clampToMin(later, min, "datetime"), later);
  assert.equal(getMinTime(later, min, "datetime"), null);
  assert.deepEqual(getMinTime({ day: null, time: null }, { day: null, time: min.time }, "time"), min.time);
});

test("kısayollar", () => {
  const sunday = new Date(2026, 2, 1, 12);
  assert.deepEqual(getShortcut("ThisWeek", sunday), { start: day(2026, 1, 23), end: day(2026, 2, 1) });
  assert.deepEqual(getShortcut("Yesterday", sunday), { start: day(2026, 1, 28), end: day(2026, 1, 28) });
  assert.deepEqual(getShortcut("LastMonth", sunday), { start: day(2026, 1, 1), end: day(2026, 1, 28) });
  assert.deepEqual(getShortcut("Last7Days", sunday).start, day(2026, 1, 23));
});

test("kısayol sınıra göre kapanır, şu an adıma uyar", () => {
  const now = new Date(2026, 2, 5, 12);
  const min = { day: day(2026, 2, 5), time: null };
  assert.equal(isShortcutDisabled("Yesterday", now, min), true);
  assert.equal(isShortcutDisabled("Last7Days", now, min), false);
  assert.equal(isShortcutDisabled("Yesterday", now, { day: null, time: null }), false);
  assert.deepEqual(snapTime({ hours: 14, minutes: 37 }, 15), { hours: 14, minutes: 30 });
  assert.deepEqual(snapTime({ hours: 14, minutes: 37 }), { hours: 14, minutes: 37 });
  assert.deepEqual(snapTime({ hours: 14, minutes: 37 }, 15, { hours: 14, minutes: 32 }), { hours: 14, minutes: 45 });
  assert.deepEqual(snapTime({ hours: 14, minutes: 55 }, 30, { hours: 14, minutes: 50 }), { hours: 15, minutes: 0 });
});
