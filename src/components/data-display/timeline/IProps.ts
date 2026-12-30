import type { ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { Color, Sizes, Variants } from "../../../libs/infrastructure/types";
import type { IBorderProps, IChildrenProps, IColorProps } from "../../../libs/infrastructure/types/IGlobalProps";

export type TimelineSize = Exclude<Sizes, "xs" | "2xl">;

export type TimelineSide = "start" | "end";

export type TimelineConnectorType = "solid" | "dashed" | "dotted";

export interface ITimelineConfig {
  /** Side of the line that holds the content; `alternate` switches on every item. @default "end" */
  side?: TimelineSide | "alternate";
  connector?: {
    /** @default "solid" */
    type?: TimelineConnectorType;
    /** Continues the line below the last item. @default false */
    last?: boolean;
  };
}

interface IProps extends IChildrenProps, IColorProps, IBorderProps, Omit<ViewProps, "children" | "style"> {
  /** Look of the indicator. @default "filled" */
  variant?: Extract<Variants, "filled" | "surface" | "outlined" | "borderless">;
  size?: TimelineSize;
  config?: ITimelineConfig;
  style?: StyleProp<ViewStyle>;
}

export interface ITimelineItemConfig {
  side?: TimelineSide;
  connector?: { type?: TimelineConnectorType };
}

export interface ITimelineItemProps extends IChildrenProps, Omit<ViewProps, "children" | "style"> {
  title?: ReactNode;
  description?: ReactNode;
  /** Shown across the line from the content, for example a date. */
  opposite?: ReactNode;
  /** Icon, number or Avatar on the line. A dot is drawn when it is empty. */
  indicator?: ReactNode;
  color?: Color;
  config?: ITimelineItemConfig;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
