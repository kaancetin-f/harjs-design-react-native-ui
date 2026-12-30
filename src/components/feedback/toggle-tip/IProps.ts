import type { Dispatch, ReactElement, ReactNode, SetStateAction } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import type { Side } from "../../../libs/infrastructure/shared/overlay/position";
import type { Sizes } from "../../../libs/infrastructure/types";
import type { IChildrenProps } from "../../../libs/infrastructure/types/IGlobalProps";

export type ToggleTipSize = Extract<Sizes, "xs" | "sm" | "md" | "lg">;

export type ToggleTipDirection = Side;

export interface IToggleTipConfig {
  /** Preferred side; the panel flips when it does not fit. @default "top" */
  direction?: ToggleTipDirection;
  /** Arrow that points at the trigger. @default false */
  arrow?: boolean;
  /** Space between the trigger and the panel, in points. @default 8 */
  gap?: number;
  close?: {
    /** Closes with the Android back button. @default true */
    back?: boolean;
    /** Closes when the outside is touched. @default true */
    outside?: boolean;
  };
  /** Icon of the built-in button that is shown without `children`. */
  icon?: ReactElement;
  /** Names for screen readers. */
  texts?: { trigger?: string; panel?: string };
  /** @default "tr" */
  locale?: Intl.LocalesArgument;
}

interface IProps extends IChildrenProps {
  content: ReactNode;
  /** @default "md" */
  size?: ToggleTipSize;
  open?: {
    get: boolean;
    set: Dispatch<SetStateAction<boolean>>;
  };
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  config?: IToggleTipConfig;
  /** Style of the panel. */
  style?: StyleProp<ViewStyle>;
}

export default IProps;
