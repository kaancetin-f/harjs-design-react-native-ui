import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import type IProps from "./IProps";
import { iconSize } from "../../../assets/tokens/scale";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import CalendarEN from "../../../libs/core/application/locales/calendar/en";
import CalendarTR from "../../../libs/core/application/locales/calendar/tr";
import type { CalendarView, Icons } from "../../../libs/infrastructure/types";
import Button from "../../form/button/Button";
import SegmentedControl from "../../form/segmented-control";
import { Icon } from "../../icons";
import { DEFAULT_VIEW, DEFAULT_WEEK_STARTS_ON, VIEWS, formatCalendarTitle, getWeekDays, shiftDate } from "./helpers";
import MonthView from "./MonthView";
import useStyles, { DEFAULT_HEIGHT } from "./styles";
import TimeGrid from "./TimeGrid";
import YearView from "./YearView";

const MINUTE = 60_000;

const Calendar = <T,>({
  trackedBy,
  data,
  renderItem,
  currentDate,
  defaultDate,
  onDateChange,
  view,
  defaultView = DEFAULT_VIEW,
  onViewChange,
  onEventPress,
  height = DEFAULT_HEIGHT,
  config,
  style,
  ...attributes
}: IProps<T>) => {
  // states
  const [now, setNow] = useState(() => new Date());

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, CalendarTR, CalendarEN);
  const [date, setDate] = useControlled(currentDate, defaultDate ?? now, onDateChange);
  const [activeView, setActiveView] = useControlled<CalendarView>(view, defaultView, onViewChange);

  // variables
  const locale = config?.locale ?? "tr";
  const weekStartsOn = config?.weekStartsOn ?? DEFAULT_WEEK_STARTS_ON;
  const title = formatCalendarTitle(date, activeView, String(locale), weekStartsOn);

  // methods
  const open = (day: Date, nextView?: CalendarView) => {
    setDate(day);
    if (nextView) setActiveView(nextView);
  };

  const arrow = (icon: Icons, label: string, direction: 1 | -1) => (
    <Button
      variant="borderless"
      color="gray"
      size="md"
      shape="square"
      border={{ radius: "full" }}
      accessibilityLabel={label}
      icon={{ element: <Icon icon={icon} size={iconSize.sm} /> }}
      onPress={() => setDate(shiftDate(date, activeView, direction))}
    />
  );

  // useEffects
  // Şu anki saat çizgisi dakikada bir ilerler
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), MINUTE);
    return () => clearInterval(timer);
  }, []);

  // variables
  const viewProps = { trackedBy, data, renderItem, onEventPress, locale, weekStartsOn, date, now, open };

  return (
    <View accessibilityLabel={t("Calendar.Label")} {...attributes} style={[styles.root, { height }, style]}>
      <View style={styles.nav}>
        <Text accessibilityRole="header" accessibilityLiveRegion="polite" numberOfLines={2} style={styles.title}>
          {title}
        </Text>
        <Button variant="outlined" color="gray" onPress={() => setDate(new Date())}>
          {t("Calendar.Today")}
        </Button>
        {arrow("CaretLeft", t("Calendar.Previous"), -1)}
        {arrow("CaretRight", t("Calendar.Next"), 1)}
      </View>

      <SegmentedControl
        size="sm"
        accessibilityLabel={t("Calendar.View")}
        value={activeView}
        options={VIEWS.map((item) => ({ value: item, label: t(`Calendar.View.${item}`) }))}
        onChange={(next) => setActiveView(next as CalendarView)}
      />

      {activeView === "Month" ? (
        <MonthView {...viewProps} />
      ) : activeView === "Year" ? (
        <YearView {...viewProps} />
      ) : (
        <TimeGrid
          key={activeView}
          {...viewProps}
          days={activeView === "Day" ? [date] : getWeekDays(date, weekStartsOn)}
        />
      )}
    </View>
  );
};

Calendar.displayName = "Calendar";
export default Calendar;
