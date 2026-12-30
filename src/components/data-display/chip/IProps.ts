import type { GestureResponderEvent, StyleProp, ViewProps, ViewStyle } from "react-native";
import type { ImageSource } from "../../../libs/infrastructure/shared/IMAGE";
import type {
  IBorderProps,
  IColorProps,
  IFontWeightProps,
  IIconProps,
  ISizeProps,
  IUpperCaseProps,
  IVariantProps,
} from "../../../libs/infrastructure/types/IGlobalProps";

export type ChipImage = {
  /** Image address, or the result of `require("./photo.png")`. */
  src: ImageSource;
  alt?: string;
  position?: "start" | "end";
  fit?: "cover" | "contain";
};

interface IProps
  extends
    IVariantProps,
    IColorProps,
    IBorderProps,
    IIconProps,
    ISizeProps,
    IUpperCaseProps,
    IFontWeightProps,
    Omit<ViewProps, "children" | "style"> {
  text: string;
  /** Background color outside the palette. */
  customColor?: string;
  image?: ChipImage | ChipImage[];
  /** Shows a remove button. */
  onDelete?: (event: GestureResponderEvent) => void;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
    delete?: { label?: string };
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
