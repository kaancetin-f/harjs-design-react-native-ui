import type { ReactNode, Ref } from "react";
import type { PressableInstance, PressableProps, StyleProp, ViewStyle } from "react-native";
import type {
  IBorderProps,
  IChildrenProps,
  IColorProps,
  IIconProps,
  ISizeProps,
  IUpperCaseProps,
  IVariantProps,
} from "../../../libs/infrastructure/types/IGlobalProps";

interface IProps
  extends
    IChildrenProps,
    IVariantProps,
    IColorProps,
    IBorderProps,
    IIconProps,
    ISizeProps,
    IUpperCaseProps,
    Omit<PressableProps, "children" | "style" | "disabled" | "ref"> {
  ref?: Ref<PressableInstance>;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  shape?: "circle" | "square";
  position?: {
    type: "absolute";
    inset: ("top" | "right" | "bottom" | "left")[];
  };
  /**
   * Horizontal alignment of the icon + label inside the button.
   * `icon.position` still controls which side of the text the icon sits on.
   * The difference is visible on `fullWidth` or any stretched control.
   * @default "center"
   */
  align?: "left" | "center" | "right";
  fullWidth?: boolean;
  loading?: boolean;
  spinner?: ReactNode;
  config?: {
    /**
     * Metnin sağında ikinci bir ikon. `icon` (başta) ile birlikte kullanılınca
     * leading ve trailing ikon aynı anda görünür.
     */
    endIcon?: ReactNode;
  };
}

export default IProps;
