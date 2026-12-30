import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import CalendarEN from "../../../libs/core/application/locales/calendar/en";
import CalendarTR from "../../../libs/core/application/locales/calendar/tr";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import {
  DAYS_IN_WEEK,
  endOfDay,
  eventsInRange,
  getEventColor,
  getMonthGrid,
  isSameDay,
  isSameMonth,
  startOfDay,
} from "./helpers";
import type { CalendarViewProps } from "./IProps";
import useStyles from "./styles";

const MAX_DOTS = 3;

/** Month: günlerde etkinlik noktaları, altında seçili günün listesi. */
const MonthView = <T,>({
  trackedBy,
  data,
  renderItem,
  onEventPress,
  locale,
  weekStartsOn,
  date,
  now,
  open,
}: CalendarViewProps<T>) => {
  // hooks
  const styles = useStyles();
  const tones = useTones().color;
  const t = useLocale(locale, CalendarTR, CalendarEN);

  // variables
  const days = getMonthGrid(date, weekStartsOn);

  // methods
  const eventsOf = (day: Date) => eventsInRange(data, startOfDay(day).getTime(), endOfDay(day).getTime());
  const toneOf = (event: T) => tones[getEventColor(String(event[trackedBy as keyof T]))];
  const clock = (value: Date) =>
    value.toLocaleTimeString(String(locale), { hour: "2-digit", minute: "2-digit", hour12: false });

  const renderDay = (day: Date) => {
    const events = eventsOf(day);
    const today = isSameDay(day, now);
    const selected = isSameDay(day, date);
    const label = day.toLocaleDateString(String(locale), { day: "numeric", month: "long", year: "numeric" });

    return (
      <Pressable
        key={day.toISOString()}
        accessibilityRole="button"
        accessibilityLabel={events.length > 0 ? `${label}, ${t("Calendar.Events", events.length)}` : label}
        accessibilityState={{ selected }}
        onPress={() => open(day)}
        style={styles.monthDay}
      >
        {({ pressed }) => (
          <>
            <View
              style={[
                styles.date,
                pressed ? styles.datePressed : undefined,
                selected ? styles.selected : undefined,
                today ? styles.today : undefined,
              ]}
            >
              <Text
                style={[
                  styles.text,
                  isSameMonth(day, date) ? undefined : styles.outside,
                  selected ? styles.brand : undefined,
                  today ? styles.onDark : undefined,
                ]}
              >
                {day.getDate()}
              </Text>
            </View>
            <View style={styles.dots}>
              {events.slice(0, MAX_DOTS).map(({ event, originalIndex }) => (
                <View key={originalIndex} style={[styles.dot, { backgroundColor: toneOf(event).solid }]} />
              ))}
            </View>
          </>
        )}
      </Pressable>
    );
  };

  // variables
  const selectedEvents = eventsOf(date);

  return (
    <View style={styles.panel}>
      <View style={styles.month}>
        <View aria-hidden style={styles.row}>
          {days.slice(0, DAYS_IN_WEEK).map((day) => (
            <Text key={day.getDay()} numberOfLines={1} style={styles.weekday}>
              {day.toLocaleDateString(String(locale), { weekday: "short" })}
            </Text>
          ))}
        </View>
        {Array.from({ length: days.length / DAYS_IN_WEEK }, (_, week) => (
          <View key={week} style={styles.row}>
            {days.slice(week * DAYS_IN_WEEK, (week + 1) * DAYS_IN_WEEK).map(renderDay)}
          </View>
        ))}
      </View>

      <ScrollView nestedScrollEnabled style={styles.agenda} contentContainerStyle={styles.agendaContent}>
        <Text accessibilityRole="header" accessibilityLiveRegion="polite" style={styles.yearTitle}>
          {date.toLocaleDateString(String(locale), { weekday: "long", day: "numeric", month: "long" })}
        </Text>
        {selectedEvents.length === 0 ? <Text style={styles.secondary}>{t("Calendar.Empty")}</Text> : null}
        {selectedEvents.map(({ event, originalIndex }) => (
          <Pressable
            key={String(event[trackedBy])}
            accessibilityRole={onEventPress ? "button" : undefined}
            onPress={onEventPress ? () => onEventPress(event, originalIndex) : undefined}
            style={({ pressed }) => [styles.agendaItem, pressed ? styles.datePressed : undefined]}
          >
            <View style={[styles.agendaBar, { backgroundColor: toneOf(event).solid }]} />
            <View style={styles.fill}>
              <TextContent style={styles.text}>{renderItem(event, originalIndex)}</TextContent>
              <Text style={styles.time}>{`${clock(event.start)} – ${clock(event.end)}`}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

MonthView.displayName = "Calendar.Month";
export default MonthView;
