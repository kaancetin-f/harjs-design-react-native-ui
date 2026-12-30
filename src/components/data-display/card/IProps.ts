import type { ReactNode } from "react";
import type { DimensionValue, StyleProp, ViewProps, ViewStyle } from "react-native";
import type { ImageSource } from "../../../libs/infrastructure/shared/IMAGE";
import type { CardColors, Status } from "../../../libs/infrastructure/types";
import type { IBorderProps, IChildrenProps, IVariantProps } from "../../../libs/infrastructure/types/IGlobalProps";

export type CardImagePosition = "top" | "overlay" | "start" | "end";

export type CardImage = {
  /** Image address, or the result of `require("./photo.png")`. */
  src: ImageSource;
  alt?: string;
  height?: DimensionValue;
  width?: DimensionValue;
  position?: CardImagePosition;
  fit?: "cover" | "contain";
};

interface IProps extends IChildrenProps, IVariantProps, IBorderProps, Omit<ViewProps, "children" | "style"> {
  title?: string;
  color?: CardColors;
  /** Colored line on the leading edge. */
  status?: Extract<Status, "primary" | "success" | "warning" | "danger">;
  /** Rendered at the end of the title row. */
  actions?: ReactNode;
  image?: CardImage;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
