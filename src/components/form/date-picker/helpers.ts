export type CalendarDay = {
  year: number;
  /** 0 ile başlayan ay (Date.getMonth). */
  month: number;
  day: number;
};

export type ClockTime = { hours: number; minutes: number };

/** Seçilmekte olan an. Yalnız saat seçilirken gün boş kalır. */
export type Moment = { day: CalendarDay | null; time: ClockTime | null };

export type Mode = "date" | "datetime" | "time";

export const EMPTY: Moment = { day: null, time: null };

const pad = (value: number) => String(value).padStart(2, "0");

export const formatTime = ({ hours, minutes }: ClockTime) => `${pad(hours)}:${pad(minutes)}`;

export const formatDay = ({ year, month, day }: CalendarDay) => `${pad(day)}.${pad(month + 1)}.${year}`;

export const dayTimestamp = ({ year, month, day }: CalendarDay): number => Date.UTC(year, month, day);

export const isSameDay = (a: CalendarDay | null, b: CalendarDay | null): boolean =>
  a !== null && b !== null && dayTimestamp(a) === dayTimestamp(b);

export const isDayBefore = (a: CalendarDay, b: CalendarDay): boolean => dayTimestamp(a) < dayTimestamp(b);

const toMinutes = ({ hours, minutes }: ClockTime) => hours * 60 + minutes;

export const isTimeBefore = (a: ClockTime, b: ClockTime): boolean => toMinutes(a) < toMinutes(b);

export const toDay = (date: Date): CalendarDay => ({
  year: date.getFullYear(),
  month: date.getMonth(),
  day: date.getDate(),
});

export const toTime = (date: Date): ClockTime => ({ hours: date.getHours(), minutes: date.getMinutes() });

/** Değerdeki saat dilimi yok sayılır; yazılan gün ve saat olduğu gibi okunur. */
export const parseValue = (value: string | undefined, mode: Mode): Moment => {
  if (!value) return EMPTY;
  const [date, clock = ""] = value.includes("T") ? value.split("T") : mode === "time" ? ["", value] : [value];
  const [hours, minutes] = clock.split(":").map((part) => parseInt(part, 10));
  const time = Number.isFinite(hours) && Number.isFinite(minutes) ? { hours, minutes } : null;
  if (mode === "time") return { day: null, time };

  const [year, month, day] = date.split("-").map(Number);
  if (![year, month, day].every(Number.isFinite)) return EMPTY;
  return {
    day: { year, month: month - 1, day },
    time: mode === "datetime" ? (time ?? { hours: 0, minutes: 0 }) : null,
  };
};

/** React paketiyle aynı biçim: tarih ISO metni, yalnız saat "SS:dd". */
export const toValue = ({ day, time }: Moment, mode: Mode): string => {
  if (mode === "time") return time ? formatTime(time) : "";
  if (!day) return "";
  const clock = mode === "datetime" && time ? time : { hours: 0, minutes: 0 };
  return new Date(Date.UTC(day.year, day.month, day.day, clock.hours, clock.minutes)).toISOString();
};

export const toDisplay = ({ day, time }: Moment, mode: Mode): string => {
  if (mode === "time") return time ? formatTime(time) : "";
  if (!day) return "";
  return mode === "datetime" && time ? `${formatDay(day)} ${formatTime(time)}` : formatDay(day);
};

/** Seçilebilecek en erken saat: sınır yalnız aynı günde ya da yalnız saat seçilirken geçerlidir. */
export const getMinTime = (moment: Moment, min: Moment, mode: Mode): ClockTime | null =>
  mode === "time" || isSameDay(moment.day, min.day) ? min.time : null;

/** Sınırdan önceki anı sınıra taşır. */
export const clampToMin = (moment: Moment, min: Moment, mode: Mode): Moment => {
  const day = moment.day && min.day && isDayBefore(moment.day, min.day) ? min.day : moment.day;
  const minTime = getMinTime({ day, time: moment.time }, min, mode);
  const time =
    moment.time && minTime && (day !== moment.day || isTimeBefore(moment.time, minTime)) ? minTime : moment.time;
  return { day, time };
};

/** Kısayolun bütün günleri sınırdan önceyse seçilecek bir şey yoktur. */
export const isShortcutDisabled = (shortcut: Shortcut, now: Date, min: Moment): boolean =>
  min.day !== null && isDayBefore(getShortcut(shortcut, now).end, min.day);

/** Şu anki saati listedeki adıma indirir; sınırın altında kalırsa sınırdan sonraki ilk adıma çıkarır. */
export const snapTime = (time: ClockTime, step = 1, min: ClockTime | null = null): ClockTime => {
  const snapped = { hours: time.hours, minutes: Math.floor(time.minutes / step) * step };
  if (!min || !isTimeBefore(snapped, min)) return snapped;
  const next = Math.ceil(min.minutes / step) * step;
  if (next < 60) return { hours: min.hours, minutes: next };
  return min.hours < 23 ? { hours: min.hours + 1, minutes: 0 } : min;
};

/** Pazartesiyle başlayan ay çizelgesi: haftalar, ayın dışındaki yerler boş. */
export const getWeeks = (year: number, month: number): (CalendarDay | null)[][] => {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const weeks = Math.ceil((offset + count) / 7);

  return Array.from({ length: weeks }, (_, week) =>
    Array.from({ length: 7 }, (_, index) => {
      const day = week * 7 + index - offset + 1;
      return day > 0 && day <= count ? { year, month, day } : null;
    }),
  );
};

export const shiftMonth = ({ year, month }: { year: number; month: number }, by: number) => {
  const date = new Date(year, month + by, 1);
  return { year: date.getFullYear(), month: date.getMonth() };
};

export const SHORTCUTS = [
  "Today",
  "Yesterday",
  "Last7Days",
  "Last30Days",
  "ThisWeek",
  "ThisMonth",
  "LastMonth",
  "ThisYear",
] as const;
export type Shortcut = (typeof SHORTCUTS)[number];

export const getShortcut = (shortcut: Shortcut, now: Date): { start: CalendarDay; end: CalendarDay } => {
  const [year, month, day] = [now.getFullYear(), now.getMonth(), now.getDate()];
  const range = (start: Date, end: Date = now) => ({ start: toDay(start), end: toDay(end) });
  // Hafta pazartesi başlar
  const weekday = (now.getDay() + 6) % 7;

  switch (shortcut) {
    case "Today":
      return range(now);
    case "Yesterday": {
      const yesterday = new Date(year, month, day - 1);
      return range(yesterday, yesterday);
    }
    case "Last7Days":
      return range(new Date(year, month, day - 6));
    case "Last30Days":
      return range(new Date(year, month, day - 29));
    case "ThisWeek":
      return range(new Date(year, month, day - weekday), new Date(year, month, day - weekday + 6));
    case "ThisMonth":
      return range(new Date(year, month, 1), new Date(year, month + 1, 0));
    case "LastMonth":
      return range(new Date(year, month - 1, 1), new Date(year, month, 0));
    case "ThisYear":
      return range(new Date(year, 0, 1), new Date(year, 11, 31));
  }
};
