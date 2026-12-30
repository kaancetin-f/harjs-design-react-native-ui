import type { ViewProps } from "react-native";
import type { ParagraphColors } from "../../../../libs/infrastructure/types";
import type { IChildrenProps, IFontWeightProps, ISizeProps } from "../../../../libs/infrastructure/types/IGlobalProps";

interface IProps extends IChildrenProps, ISizeProps, IFontWeightProps, Omit<ViewProps, "children"> {
  color?: ParagraphColors | (string & {});
  align?: "left" | "center" | "right";
  cite?: string;
}

export default IProps;
