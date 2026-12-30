import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { DAYS_IN_WEEK, endOfDay, eventsInRange, getMonthGrid, isSameDay, isSameMonth, startOfDay } from "./helpers";
import type { CalendarViewProps } from "./IProps";
import useStyles from "./styles";

/** Year: günler dokunmak için küçük olduğundan ayın tamamı tek düğmedir. */
const YearView = <T,>({ data, locale, weekStartsOn, date, now, open }: CalendarViewProps<T>) => {
  // hooks
  const styles = useStyles();

  // variables
  const year = date.getFullYear();
  const months = Array.from({ length: 12 }, (_, month) => new Date(year, month, 1));

  // methods
  const renderDay = (day: Date, month: Date) => {
    if (!isSameMonth(day, month)) return <View key={day.toISOString()} style={styles.yearDay} />;

    const today = isSameDay(day, now);
    const hasEvents = eventsInRange(data, startOfDay(day).getTime(), endOfDay(day).getTime()).length > 0;
    return (
      <View key={day.toISOString()} style={styles.yearDay}>
        <View style={[styles.yearDate, hasEvents ? styles.hasEvents : undefined, today ? styles.today : undefined]}>
          <Text style={[styles.yearText, today ? styles.onDark : undefined]}>{day.getDate()}</Text>
        </View>
      </View>
    );
  };

  return (
    <ScrollView nestedScrollEnabled style={styles.fill} contentContainerStyle={styles.year}>
      {months.map((month) => {
        const days = getMonthGrid(month, weekStartsOn);
        const name = month.toLocaleDateString(String(locale), { month: "long" });
        return (
          <Pressable
            key={month.getMonth()}
            accessibilityRole="button"
            accessibilityLabel={`${name} ${year}`}
            onPress={() => open(month, "Month")}
            style={({ pressed }) => [styles.yearMonth, pressed ? styles.yearMonthPressed : undefined]}
          >
            <Text style={styles.yearTitle}>{name}</Text>
            <View>
              <View style={styles.row}>
                {days.slice(0, DAYS_IN_WEEK).map((day) => (
                  <Text key={day.getDay()} style={styles.yearWeekday}>
                    {day.toLocaleDateString(String(locale), { weekday: "narrow" })}
                  </Text>
                ))}
              </View>
              {Array.from({ length: days.length / DAYS_IN_WEEK }, (_, week) => (
                <View key={week} style={styles.row}>
                  {days.slice(week * DAYS_IN_WEEK, (week + 1) * DAYS_IN_WEEK).map((day) => renderDay(day, month))}
                </View>
              ))}
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

YearView.displayName = "Calendar.Year";
export default YearView;
