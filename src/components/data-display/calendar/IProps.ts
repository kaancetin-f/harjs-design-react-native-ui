import type { ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { CalendarView } from "../../../libs/infrastructure/types";

export type CalendarEvent = { start: Date; end: Date };

export type CalendarConfig = {
  /** @default "tr" */
  locale?: Intl.LocalesArgument;
  /** First day of the week; 0 is Sunday. @default 1 */
  weekStartsOn?: number;
};

/** Görünümlerin paylaştığı prop'lar. */
export type CalendarViewProps<T> = {
  trackedBy: keyof (T & CalendarEvent);
  data: (T & CalendarEvent)[];
  renderItem: (item: T, index: number) => ReactNode;
  onEventPress?: (item: T & CalendarEvent, index: number) => void;
  locale: Intl.LocalesArgument;
  weekStartsOn: number;
  date: Date;
  now: Date;
  /** Seçilen günü, istenirse görünümü de değiştirerek açar. */
  open: (date: Date, view?: CalendarView) => void;
};

interface IProps<T> extends Omit<ViewProps, "children" | "style"> {
  /** Field that identifies an event. Its color is chosen from this value. */
  trackedBy: keyof (T & CalendarEvent);
  data: (T & CalendarEvent)[];
  renderItem: (item: T, index: number) => ReactNode;
  /** Controlled date. */
  currentDate?: Date;
  /** Initial date when uncontrolled. Defaults to today. */
  defaultDate?: Date;
  onDateChange?: (date: Date) => void;
  /** Controlled view. */
  view?: CalendarView;
  /** @default "Week" */
  defaultView?: CalendarView;
  onViewChange?: (view: CalendarView) => void;
  onEventPress?: (item: T & CalendarEvent, index: number) => void;
  /** @default 576 */
  height?: number;
  config?: CalendarConfig;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
