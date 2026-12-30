import React, { useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import type { LayoutChangeEvent, ScrollViewInstance } from "react-native";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import {
  CELL_HEIGHT,
  HOURS_IN_DAY,
  computeEventLayout,
  endOfDay,
  eventsInRange,
  getEventColor,
  getTimeOffset,
  isSameDay,
  startOfDay,
} from "./helpers";
import type { CalendarViewProps } from "./IProps";
import useStyles, { DAY_WIDTH, GUTTER } from "./styles";

const HOURS = Array.from({ length: HOURS_IN_DAY }, (_, hour) => hour);
const HEIGHT = HOURS_IN_DAY * CELL_HEIGHT;

/** Day ve Week: saat çizelgesi. Günler sığmazsa yana kayar, saatler yerinde kalır. */
const TimeGrid = <T,>({
  days,
  trackedBy,
  data,
  renderItem,
  onEventPress,
  locale,
  date,
  now,
  open,
}: CalendarViewProps<T> & { days: Date[] }) => {
  // refs
  const _head = useRef<ScrollViewInstance>(null);
  const _hours = useRef<ScrollViewInstance>(null);
  const _days = useRef<ScrollViewInstance>(null);
  const _placed = useRef({ hours: false, days: false });

  // states
  const [width, setWidth] = useState(0);

  // hooks
  const styles = useStyles();
  const tones = useTones().color;

  // variables
  const dayWidth = Math.max((width - GUTTER) / days.length, DAY_WIDTH);
  const isWeek = days.length > 1;

  // methods
  // İlk açılışta şu anki saat görünür
  const showNow = ({ nativeEvent }: LayoutChangeEvent) => {
    if (_placed.current.hours) return;
    _placed.current.hours = true;
    _hours.current?.scrollTo({ y: getTimeOffset(now) - nativeEvent.layout.height / 3, animated: false });
  };

  const renderHead = (day: Date) => {
    const today = isSameDay(day, now);
    return (
      <Pressable
        key={day.toISOString()}
        accessibilityRole={isWeek ? "button" : "header"}
        accessibilityLabel={day.toLocaleDateString(String(locale), { weekday: "long", day: "numeric", month: "long" })}
        disabled={!isWeek}
        onPress={() => open(day, "Day")}
        style={[styles.headDay, { width: dayWidth }]}
      >
        <Text style={[styles.dayName, today ? styles.brand : undefined]}>
          {day.toLocaleDateString(String(locale), { weekday: "short" }).toLocaleUpperCase(String(locale))}
        </Text>
        <View style={[styles.date, today ? styles.today : undefined]}>
          <Text style={[styles.dateText, today ? styles.onDark : undefined]}>{day.getDate()}</Text>
        </View>
      </Pressable>
    );
  };

  const renderDay = (day: Date, dayIndex: number) => {
    const start = startOfDay(day).getTime();
    const end = endOfDay(day).getTime();

    return (
      <View
        key={day.toISOString()}
        style={[{ width: dayWidth, height: HEIGHT }, dayIndex > 0 ? styles.column : undefined]}
      >
        {computeEventLayout(eventsInRange(data, start, end), start, end).map(({ event, layout, originalIndex }) => {
          const tone = tones[getEventColor(String(event[trackedBy]))];
          return (
            <Pressable
              key={String(event[trackedBy])}
              accessibilityRole={onEventPress ? "button" : undefined}
              onPress={onEventPress ? () => onEventPress(event, originalIndex) : undefined}
              style={({ pressed }) => [
                styles.event,
                {
                  top: layout.top,
                  height: layout.height,
                  left: `${(100 * layout.column) / layout.totalColumns}%`,
                  width: `${100 / layout.totalColumns}%`,
                  backgroundColor: tone.solid,
                  borderColor: tone.solidPressed,
                },
                pressed ? styles.pressed : undefined,
              ]}
            >
              <TextContent style={styles.eventText}>{renderItem(event, originalIndex)}</TextContent>
            </Pressable>
          );
        })}
        {isSameDay(day, now) ? (
          <View aria-hidden pointerEvents="none" style={[styles.now, { top: getTimeOffset(now) }]}>
            <View style={styles.nowDot} />
          </View>
        ) : null}
      </View>
    );
  };

  // useEffects
  // Genişlik ölçülünce hafta seçili güne kayar
  useEffect(() => {
    if (_placed.current.days || width === 0) return;
    _placed.current.days = true;
    const index = days.findIndex((day) => isSameDay(day, date));
    _days.current?.scrollTo({ x: Math.max(0, index) * dayWidth, animated: false });
  });

  return (
    <View onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)} style={styles.panel}>
      <View style={styles.head}>
        <View style={styles.gutter} />
        {/* Elle kaymaz; gövdenin yatay konumunu izler */}
        <ScrollView ref={_head} horizontal scrollEnabled={false} showsHorizontalScrollIndicator={false}>
          {days.map(renderHead)}
        </ScrollView>
      </View>

      <ScrollView ref={_hours} nestedScrollEnabled onLayout={showNow} style={styles.fill}>
        <View style={styles.row}>
          <View aria-hidden style={[styles.gutter, { height: HEIGHT }]}>
            {HOURS.slice(1).map((hour) => (
              <Text key={hour} style={[styles.clock, { top: hour * CELL_HEIGHT }]}>
                {`${String(hour).padStart(2, "0")}:00`}
              </Text>
            ))}
          </View>
          <ScrollView
            ref={_days}
            horizontal
            nestedScrollEnabled
            bounces={false}
            scrollEventThrottle={16}
            showsHorizontalScrollIndicator={false}
            onScroll={({ nativeEvent }) => _head.current?.scrollTo({ x: nativeEvent.contentOffset.x, animated: false })}
            style={[styles.fill, styles.column]}
          >
            {HOURS.slice(1).map((hour) => (
              <View key={hour} aria-hidden style={[styles.hour, { top: hour * CELL_HEIGHT }]} />
            ))}
            {days.map(renderDay)}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
};

TimeGrid.displayName = "Calendar.TimeGrid";
export default TimeGrid;
