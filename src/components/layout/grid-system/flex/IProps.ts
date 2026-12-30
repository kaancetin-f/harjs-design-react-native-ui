import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { IChildrenProps } from "../../../../libs/infrastructure/types/IGlobalProps";

type FlexStyle = Pick<
  ViewStyle,
  | "flexDirection"
  | "flexWrap"
  | "justifyContent"
  | "alignItems"
  | "alignContent"
  | "alignSelf"
  | "flex"
  | "flexGrow"
  | "flexShrink"
  | "flexBasis"
  | "gap"
  | "rowGap"
  | "columnGap"
  | "width"
  | "height"
>;

interface IProps extends IChildrenProps, FlexStyle, Omit<ViewProps, "children" | "style"> {
  style?: StyleProp<ViewStyle>;
}

export default IProps;
