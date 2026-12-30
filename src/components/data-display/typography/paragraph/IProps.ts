import type { TextProps } from "react-native";
import type { ParagraphColors } from "../../../../libs/infrastructure/types";
import type {
  IChildrenProps,
  IFontWeightProps,
  ISizeProps,
  IUpperCaseProps,
} from "../../../../libs/infrastructure/types/IGlobalProps";

interface IProps extends IChildrenProps, ISizeProps, IUpperCaseProps, IFontWeightProps, Omit<TextProps, "children"> {
  color?: ParagraphColors | (string & {});
  align?: "left" | "center" | "right";
}

export default IProps;
