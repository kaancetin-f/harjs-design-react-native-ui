import React, { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import type { StyleProp, TextStyle } from "react-native";
import type Props from "./Props";
import type { DateRangeValue } from "./Props";
import { iconSize } from "../../../assets/tokens/scale";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import DatePickerEN from "../../../libs/core/application/locales/date-picker/en";
import DatePickerTR from "../../../libs/core/application/locales/date-picker/tr";
import Drawer from "../../feedback/drawer";
import { Icon } from "../../icons";
import Button from "../button/Button";
import Field from "../input/Field";
import { FIELD_SIZE } from "../input/styles";
import SegmentedControl from "../segmented-control";
import Clock from "./Clock";
import {
  clampToMin,
  EMPTY,
  formatDay,
  formatTime,
  getMinTime,
  getShortcut,
  isDayBefore,
  isShortcutDisabled,
  parseValue,
  SHORTCUTS,
  snapTime,
  toDisplay,
  toTime,
  toValue,
} from "./helpers";
import type { CalendarDay, ClockTime, Mode, Moment, Shortcut } from "./helpers";
import Month from "./Month";
import useStyles from "./styles";

type Draft = { start: Moment; end: Moment };

const DatePicker: React.FC<Props> = ({
  ref,
  multiple,
  value,
  defaultValue,
  onChange,
  min,
  readOnly = false,
  label,
  placeholder,
  required,
  disabled = false,
  variant,
  color,
  border,
  size = "md",
  validation,
  config,
  style,
  ...attributes
}) => {
  // states
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Draft>({ start: EMPTY, end: EMPTY });
  const [side, setSide] = useState<"start" | "end">("start");
  const [panel, setPanel] = useState<"date" | "time">("date");
  // Kısayol takvimi başlangıç ayına götürsün diye takvim yeniden kurulur
  const [calendarKey, setCalendarKey] = useState(0);

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, DatePickerTR, DatePickerEN);
  // Union içeride tek biçime, aralığa indirilir
  const toRange = (current: string | DateRangeValue | undefined): DateRangeValue | undefined =>
    typeof current === "string" ? { start: current, end: "" } : current;
  const [selected, setSelected] = useControlled<DateRangeValue>(
    toRange(value),
    toRange(defaultValue) ?? { start: "", end: "" },
    (next) => {
      if (multiple) (onChange as ((next: DateRangeValue) => void) | undefined)?.(next);
      else (onChange as ((next: string) => void) | undefined)?.(next.start);
    },
  );

  // variables
  const mode: Mode = config?.isOnlyClock ? "time" : config?.isClock ? "datetime" : "date";
  const metrics = FIELD_SIZE[size];
  const texts = [selected.start, multiple ? selected.end : ""].map((item) => toDisplay(parseValue(item, mode), mode));
  const filled = texts.some(Boolean);
  const format =
    mode === "time"
      ? t("DatePicker.Placeholder.Time")
      : mode === "date"
        ? t("DatePicker.Placeholder.Date")
        : `${t("DatePicker.Placeholder.Date")} ${t("DatePicker.Placeholder.Time")}`;

  // variables -> Draft
  const current = draft[side];
  const minimum = parseValue(min, mode);
  const lowerBound = side === "end" && (draft.start.day || draft.start.time) ? draft.start : minimum;
  const isComplete = (moment: Moment) => (mode === "time" ? moment.time !== null : moment.day !== null);
  const canSave = isComplete(draft.start) && (!multiple || isComplete(draft.end));
  const showClock = mode === "time" || (mode === "datetime" && panel === "time");
  const shortcuts = multiple ? SHORTCUTS : SHORTCUTS.slice(0, 2);

  // methods
  const show = () => {
    if (readOnly) return;
    setDraft({ start: parseValue(selected.start, mode), end: multiple ? parseValue(selected.end, mode) : EMPTY });
    setSide("start");
    setPanel("date");
    setOpen(true);
  };

  const save = (next: Draft) => {
    setSelected({ start: toValue(next.start, mode), end: multiple ? toValue(next.end, mode) : "" });
    setOpen(false);
  };

  /** Başlangıç bitişi geçerse bitiş de onunla birlikte ilerler. */
  const change = (moment: Moment, end = draft.end): Draft => {
    const bounded = clampToMin(moment, lowerBound, mode);
    const next =
      side === "end" ? { start: draft.start, end: bounded } : { start: bounded, end: clampToMin(end, bounded, mode) };
    setDraft(next);
    return next;
  };

  const selectDay = (day: CalendarDay) => {
    // Yeni başlangıç eski bitişten sonraysa aralık baştan seçilir
    const restart = side === "start" && draft.end.day !== null && isDayBefore(draft.end.day, day);
    const time = mode === "datetime" ? (current.time ?? { hours: 0, minutes: 0 }) : null;
    const next = change({ day, time }, restart ? EMPTY : draft.end);
    if (multiple && side === "start") setSide("end");
    // Tek tarihte onaya gerek yoktur
    if (!multiple && mode === "date") save(next);
  };

  const selectNow = () =>
    selectTime(snapTime(toTime(new Date()), config?.step?.minutes, getMinTime(current, lowerBound, mode)));

  const selectTime = (time: ClockTime) => change({ day: current.day, time });

  const applyShortcut = (shortcut: Shortcut) => {
    const now = new Date();
    const { start, end } = getShortcut(shortcut, now);
    const time = mode === "datetime" ? snapTime(toTime(now), config?.step?.minutes) : null;
    const from = clampToMin({ day: start, time }, minimum, mode);
    const next = { start: from, end: multiple ? clampToMin({ day: end, time }, from, mode) : EMPTY };
    setDraft(next);
    setCalendarKey((key) => key + 1);
    if (!multiple && mode === "date") save(next);
  };

  // refs
  const _textStyle = (text: string): StyleProp<TextStyle>[] => [
    styles.value,
    metrics.text,
    text ? undefined : styles.placeholder,
    disabled ? styles.disabledText : undefined,
  ];

  return (
    <>
      <Field
        label={label}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        variant={variant}
        color={color}
        border={border}
        size={size}
        validation={validation}
        filled={filled}
        focused={open}
        press={{
          accessibilityRole: "button",
          accessibilityLabel: label ?? placeholder ?? t(mode === "time" ? "DatePicker.Time" : "DatePicker.Date"),
          accessibilityValue: { text: texts.filter(Boolean).join(" - ") },
          accessibilityState: { expanded: open, disabled },
          ...attributes,
          ref,
          onPress: show,
        }}
        end={<Icon icon={mode === "time" ? "Clock" : "Calendar"} size={iconSize.md} />}
        style={style}
      >
        {multiple && (filled || !placeholder) ? (
          <View style={styles.range}>
            <Text numberOfLines={1} style={_textStyle(texts[0])}>
              {texts[0] || format}
            </Text>
            <Icon icon="ArrowRight" size={iconSize.sm} />
            <Text numberOfLines={1} style={_textStyle(texts[1])}>
              {texts[1] || format}
            </Text>
          </View>
        ) : (
          <Text numberOfLines={1} style={[_textStyle(texts[0]), styles.grow]}>
            {texts[0] || `${placeholder ?? format}${!label && placeholder && (required || validation) ? " *" : ""}`}
          </Text>
        )}
      </Field>

      <Drawer
        placement="bottom"
        title={label ?? placeholder ?? t(mode === "time" ? "DatePicker.Time" : "DatePicker.Date")}
        open={{ get: open, set: setOpen }}
        config={{ freeContent: true, locale: config?.locale }}
      >
        <View style={styles.sheet}>
          {/* Yatay ekranda takvim kayar, alttaki düğmeler hep görünür */}
          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
            {multiple ? (
              <SegmentedControl
                value={side}
                onChange={(next) => setSide(next as typeof side)}
                options={(["start", "end"] as const).map((key) => ({
                  value: key,
                  label: toDisplay(draft[key], mode) || t(key === "start" ? "DatePicker.Start" : "DatePicker.End"),
                  accessibilityLabel:
                    `${t(key === "start" ? "DatePicker.Start" : "DatePicker.End")} ${toDisplay(draft[key], mode)}`.trim(),
                }))}
              />
            ) : null}
            {mode === "datetime" ? (
              <SegmentedControl
                size="sm"
                value={panel}
                onChange={(next) => setPanel(next as typeof panel)}
                options={[
                  { value: "date", label: current.day && !multiple ? formatDay(current.day) : t("DatePicker.Date") },
                  { value: "time", label: current.time && !multiple ? formatTime(current.time) : t("DatePicker.Time") },
                ]}
              />
            ) : null}
            {showClock ? (
              <Clock
                // Başlangıç ile bitiş arasında geçince liste seçili saate gider
                key={side}
                time={current.time}
                min={getMinTime(current, lowerBound, mode)}
                step={config?.step?.minutes}
                locale={config?.locale}
                onSelect={selectTime}
              />
            ) : (
              <>
                {config?.isShortcutButtons === false ? null : (
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.shortcuts}
                    contentContainerStyle={styles.shortcutsContent}
                  >
                    {shortcuts.map((shortcut) => (
                      <Button
                        key={shortcut}
                        variant="outlined"
                        color="gray"
                        size="sm"
                        disabled={isShortcutDisabled(shortcut, new Date(), minimum)}
                        onPress={() => applyShortcut(shortcut)}
                      >
                        {t(`DatePicker.Shortcuts.${shortcut}`)}
                      </Button>
                    ))}
                  </ScrollView>
                )}
                <Month
                  key={calendarKey}
                  start={draft.start.day}
                  end={multiple ? draft.end.day : null}
                  min={lowerBound.day}
                  locale={config?.locale}
                  onSelect={selectDay}
                />
              </>
            )}
          </ScrollView>
          <View style={styles.footer}>
            <Button variant="borderless" color="red" size="lg" onPress={() => save({ start: EMPTY, end: EMPTY })}>
              {t("DatePicker.Button.Clear")}
            </Button>
            {mode === "time" ? (
              <Button variant="borderless" color="gray" size="lg" onPress={selectNow}>
                {t("DatePicker.Button.Now")}
              </Button>
            ) : null}
            {!multiple && mode === "date" ? null : (
              <Button size="lg" disabled={!canSave} onPress={() => save(draft)}>
                {t("DatePicker.Button.Okay")}
              </Button>
            )}
          </View>
        </View>
      </Drawer>
    </>
  );
};

DatePicker.displayName = "DatePicker";
export default DatePicker;
