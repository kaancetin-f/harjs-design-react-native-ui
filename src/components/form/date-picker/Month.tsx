import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { StyleProp, TextStyle } from "react-native";
import { iconSize } from "../../../assets/tokens/scale";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import DatePickerEN from "../../../libs/core/application/locales/date-picker/en";
import DatePickerTR from "../../../libs/core/application/locales/date-picker/tr";
import type { Icons } from "../../../libs/infrastructure/types";
import { Icon } from "../../icons";
import Button from "../button/Button";
import { dayTimestamp, getWeeks, isDayBefore, isSameDay, shiftMonth, toDay } from "./helpers";
import type { CalendarDay } from "./helpers";
import useStyles from "./styles";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const YEARS_PER_PAGE = 12;

type MonthProps = {
  start: CalendarDay | null;
  end?: CalendarDay | null;
  min: CalendarDay | null;
  locale?: Intl.LocalesArgument;
  onSelect: (day: CalendarDay) => void;
};

/** Takvim: ay çizelgesi ve başlığına dokununca açılan yıl listesi. */
const Month: React.FC<MonthProps> = ({ start, end = null, min, locale, onSelect }) => {
  // states
  const [view, setView] = useState(() => {
    const day = start ?? min ?? toDay(new Date());
    return { year: day.year, month: day.month };
  });
  const [firstYear, setFirstYear] = useState<number>();

  // hooks
  const styles = useStyles();
  const t = useLocale(locale, DatePickerTR, DatePickerEN);

  // variables
  const today = toDay(new Date());
  const months = MONTHS.map((month) => t(`DatePicker.${month}`));
  const isRange = start !== null && end !== null && !isSameDay(start, end);
  const pickingYear = firstYear !== undefined;

  // methods
  const arrow = (icon: Icons, label: string, onPress: () => void) => (
    <Button
      variant="borderless"
      color="gray"
      size="md"
      shape="square"
      border={{ radius: "full" }}
      accessibilityLabel={label}
      icon={{ element: <Icon icon={icon} /> }}
      onPress={onPress}
    />
  );

  const renderDay = (day: CalendarDay | null, index: number) => {
    if (!day) return <View key={index} style={styles.day} />;

    const isStart = isSameDay(day, start);
    const isEnd = isSameDay(day, end);
    const selected = isStart || isEnd;
    const isToday = isSameDay(day, today);
    const disabled = min !== null && isDayBefore(day, min);
    const between = isRange && dayTimestamp(day) > dayTimestamp(start) && dayTimestamp(day) < dayTimestamp(end);

    // refs
    const _textStyle: StyleProp<TextStyle>[] = [styles.dayText];
    if (isToday || between) _textStyle.push(styles.brand);
    if (selected) _textStyle.push(styles.onDark);
    if (disabled) _textStyle.push(styles.disabledText);

    return (
      <Pressable
        key={index}
        accessibilityRole="button"
        accessibilityLabel={`${day.day} ${months[day.month]} ${day.year}`}
        accessibilityState={{ selected, disabled }}
        disabled={disabled}
        onPress={() => onSelect(day)}
        style={styles.day}
      >
        {({ pressed }) => (
          <>
            {between || (isRange && selected) ? (
              // Aralığın ucunda bağlantı günün yarısından başlar
              <View style={[styles.link, { left: isStart ? "50%" : 0, right: isEnd ? "50%" : 0 }]} />
            ) : null}
            <View
              style={[styles.surface, pressed ? styles.pressed : undefined, selected ? styles.selected : undefined]}
            >
              <Text style={_textStyle}>{day.day}</Text>
              {isToday ? <View style={[styles.mark, selected ? styles.markSelected : undefined]} /> : null}
            </View>
          </>
        )}
      </Pressable>
    );
  };

  return (
    <View>
      <View style={styles.header}>
        <View style={styles.arrows}>
          {pickingYear
            ? arrow("CaretLeft", t("DatePicker.PrevYears"), () => setFirstYear(firstYear - YEARS_PER_PAGE))
            : arrow("CaretLeft", t("DatePicker.PrevMonth"), () => setView(shiftMonth(view, -1)))}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityHint={t("DatePicker.SelectYear")}
          accessibilityState={{ expanded: pickingYear }}
          accessibilityLiveRegion="polite"
          onPress={() => setFirstYear(pickingYear ? undefined : view.year - (view.year % YEARS_PER_PAGE))}
          style={({ pressed }) => [styles.titleButton, pressed ? styles.pressed : undefined]}
        >
          <Text style={styles.title}>
            {pickingYear ? `${firstYear} - ${firstYear + YEARS_PER_PAGE - 1}` : `${months[view.month]} ${view.year}`}
          </Text>
          <Icon icon={pickingYear ? "ChevronUp" : "ChevronDown"} size={iconSize.xs} />
        </Pressable>
        <View style={styles.arrows}>
          {pickingYear
            ? arrow("CaretRight", t("DatePicker.NextYears"), () => setFirstYear(firstYear + YEARS_PER_PAGE))
            : arrow("CaretRight", t("DatePicker.NextMonth"), () => setView(shiftMonth(view, 1)))}
        </View>
      </View>

      <View style={styles.body}>
        {pickingYear ? (
          <View style={styles.years}>
            {Array.from({ length: YEARS_PER_PAGE }, (_, index) => {
              const year = firstYear + index;
              const selected = year === view.year;
              const disabled = min !== null && year < min.year;
              return (
                <Pressable
                  key={year}
                  accessibilityRole="button"
                  accessibilityState={{ selected, disabled }}
                  disabled={disabled}
                  onPress={() => {
                    setView({ year, month: view.month });
                    setFirstYear(undefined);
                  }}
                  style={styles.year}
                >
                  {({ pressed }) => (
                    <View
                      style={[
                        styles.yearSurface,
                        pressed ? styles.pressed : undefined,
                        selected ? styles.selected : undefined,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          selected ? styles.onDark : undefined,
                          disabled ? styles.disabledText : undefined,
                        ]}
                      >
                        {year}
                      </Text>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        ) : (
          <>
            <View aria-hidden style={styles.week}>
              {WEEKDAYS.map((weekday) => (
                <Text key={weekday} numberOfLines={1} style={styles.weekday}>
                  {t(`DatePicker.${weekday}`)}
                </Text>
              ))}
            </View>
            {getWeeks(view.year, view.month).map((week, index) => (
              <View key={index} style={styles.week}>
                {week.map(renderDay)}
              </View>
            ))}
          </>
        )}
      </View>
    </View>
  );
};

Month.displayName = "DatePicker.Month";
export default Month;
