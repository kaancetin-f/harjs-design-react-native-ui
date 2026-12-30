import assert from "node:assert/strict";
import { test } from "node:test";
import {
  computeEventLayout,
  eventsInRange,
  formatCalendarTitle,
  getEventColor,
  getMonthGrid,
  getWeekRange,
  shiftDate,
} from "./helpers.ts";

const at = (hour: number, minute = 0, day = 5) => new Date(2026, 2, day, hour, minute);

test("hafta pazartesi ya da istenen günle başlar", () => {
  assert.equal(getWeekRange(at(12)).start.getDate(), 2);
  assert.equal(getWeekRange(at(12), 0).start.getDate(), 1);
});

test("ay çizelgesi 42 gündür ve haftanın ilk gününden başlar", () => {
  const grid = getMonthGrid(at(0));
  assert.equal(grid.length, 42);
  assert.equal(grid[0].getMonth(), 1);
  assert.equal(grid[0].getDate(), 23);
});

test("ay değişince gün son güne sığdırılır", () => {
  const next = shiftDate(new Date(2026, 0, 31), "Month", 1);
  assert.deepEqual([next.getMonth(), next.getDate()], [1, 28]);
});

test("başlık görünüme göre yazılır", () => {
  assert.equal(formatCalendarTitle(at(0), "Year"), "2026");
  assert.equal(formatCalendarTitle(at(0), "Month", "en"), "March 2026");
  assert.equal(formatCalendarTitle(at(0), "Week", "tr"), "2 – 8 Mart 2026");
});

test("çakışan etkinlikler yan yana dizilir, kısa etkinlik en az 20 dakika görünür", () => {
  const data = [
    { id: 1, start: at(9), end: at(11) },
    { id: 2, start: at(10), end: at(12) },
    { id: 3, start: at(13), end: at(13, 5) },
    { id: 4, start: at(9, 0, 6), end: at(10, 0, 6) },
  ];
  const [start, end] = [at(0).getTime(), at(23, 59).getTime()];
  const layout = computeEventLayout(eventsInRange(data, start, end), start, end);

  assert.deepEqual(
    layout.map(({ event, layout: { top, height, column, totalColumns } }) => [
      event.id,
      top,
      height,
      column,
      totalColumns,
    ]),
    [
      [1, 540, 120, 0, 2],
      [2, 600, 120, 1, 2],
      [3, 780, 20, 0, 1],
    ],
  );
});

test("renk kimliğe bağlıdır", () => {
  assert.equal(getEventColor("a"), getEventColor("a"));
});

test("gece yarısı biten etkinlik ertesi günde görünmez", () => {
  const [start, end] = [at(0, 0, 6).getTime(), at(23, 59, 6).getTime()];
  assert.equal(eventsInRange([{ start: at(22), end: at(0, 0, 6) }], start, end).length, 0);
  assert.equal(eventsInRange([{ start: at(0, 0, 6), end: at(0, 0, 6) }], start, end).length, 1);
});
