import React, { useEffect, useRef } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import type { ScrollViewInstance } from "react-native";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import DatePickerEN from "../../../libs/core/application/locales/date-picker/en";
import DatePickerTR from "../../../libs/core/application/locales/date-picker/tr";
import { isTimeBefore } from "./helpers";
import type { ClockTime } from "./helpers";
import useStyles, { TIME_ROW } from "./styles";

type ClockProps = {
  time: ClockTime | null;
  min: ClockTime | null;
  step?: number;
  locale?: Intl.LocalesArgument;
  onSelect: (time: ClockTime) => void;
};

type ColumnProps = {
  title: string;
  values: number[];
  selected?: number;
  isDisabled: (value: number) => boolean;
  onSelect: (value: number) => void;
};

const range = (count: number, step = 1) => Array.from({ length: Math.ceil(count / step) }, (_, index) => index * step);

const Column: React.FC<ColumnProps> = ({ title, values, selected, isDisabled, onSelect }) => {
  // hooks
  const styles = useStyles();

  // refs
  const _scroll = useRef<ScrollViewInstance>(null);

  // methods
  const reveal = (animated: boolean) => {
    const index = values.findIndex((value) => value === selected);
    // Seçili satırın üstünde bir satır görünür kalır
    if (index >= 0) _scroll.current?.scrollTo({ y: Math.max(0, index - 2) * TIME_ROW, animated });
  };

  // useEffects
  useEffect(() => {
    reveal(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- yalnız seçim değişince kaydırılır
  }, [selected]);

  return (
    <View style={styles.column}>
      <Text style={styles.columnTitle}>{title}</Text>
      <ScrollView
        ref={_scroll}
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        onLayout={() => reveal(false)}
      >
        {values.map((value) => {
          const disabled = isDisabled(value);
          const chosen = value === selected;
          return (
            <Pressable
              key={value}
              accessibilityRole="button"
              accessibilityLabel={`${title} ${value}`}
              accessibilityState={{ selected: chosen, disabled }}
              disabled={disabled}
              onPress={() => onSelect(value)}
              style={({ pressed }) => [
                styles.time,
                pressed ? styles.pressed : undefined,
                chosen ? styles.selected : undefined,
              ]}
            >
              <Text
                style={[styles.dayText, chosen ? styles.onDark : undefined, disabled ? styles.disabledText : undefined]}
              >
                {String(value).padStart(2, "0")}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

/** Saat ve dakika listeleri. */
const Clock: React.FC<ClockProps> = ({ time, min, step = 1, locale, onSelect }) => {
  // hooks
  const styles = useStyles();
  const t = useLocale(locale, DatePickerTR, DatePickerEN);

  // variables
  const minutes = range(60, step);
  const isMinuteDisabled = (minute: number, hours = time?.hours) =>
    min !== null && hours !== undefined && isTimeBefore({ hours, minutes: minute }, min);

  // methods
  const selectHour = (hours: number) => {
    const current = time?.minutes ?? 0;
    const next = isMinuteDisabled(current, hours)
      ? minutes.find((minute) => !isMinuteDisabled(minute, hours))
      : current;
    onSelect({ hours, minutes: next ?? current });
  };

  return (
    <View style={styles.clock}>
      <Column
        title={t("DatePicker.Hours")}
        values={range(24)}
        selected={time?.hours}
        isDisabled={(hour) => minutes.every((minute) => isMinuteDisabled(minute, hour))}
        onSelect={selectHour}
      />
      <Column
        title={t("DatePicker.Minutes")}
        values={minutes}
        selected={time?.minutes}
        isDisabled={(minute) => isMinuteDisabled(minute)}
        onSelect={(minute) => onSelect({ hours: time?.hours ?? min?.hours ?? 0, minutes: minute })}
      />
    </View>
  );
};

Column.displayName = "DatePicker.Column";
Clock.displayName = "DatePicker.Clock";
export default Clock;
