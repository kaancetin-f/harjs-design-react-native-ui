import type { PressableProps, StyleProp, ViewStyle } from "react-native";
import type {
  IBorderProps,
  IChildrenProps,
  IColorProps,
  IIconProps,
  ISizeProps,
  IStatusProps,
  IUpperCaseProps,
  IVariantProps,
} from "../../../libs/infrastructure/types/IGlobalProps";

export type BadgeConfig = {
  /** Larger counts are shown as `99+`. @default 99 */
  overflowCount?: number;
  /** Moves the mark from the corner of its host, in points: `[x, y]`. */
  offset?: [number, number];
  /** Shows the mark when `count` is 0. @default false */
  showZero?: boolean;
};

interface IProps
  extends
    IChildrenProps,
    IVariantProps,
    IStatusProps,
    IColorProps,
    ISizeProps,
    IIconProps,
    IBorderProps,
    IUpperCaseProps,
    Omit<PressableProps, "children" | "style" | "disabled" | "ref"> {
  text?: string;
  count?: number | string;
  dot?: boolean;
  disabled?: boolean;
  config?: BadgeConfig;
  style?: StyleProp<ViewStyle>;
}

export interface IRibbonProps extends IChildrenProps, IStatusProps, IColorProps {
  text: string;
  /** @default "end" */
  placement?: "start" | "end";
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
