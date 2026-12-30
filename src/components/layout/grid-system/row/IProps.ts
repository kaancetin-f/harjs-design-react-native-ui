import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { IChildrenProps } from "../../../../libs/infrastructure/types/IGlobalProps";

interface IProps extends IChildrenProps, Omit<ViewProps, "children" | "style"> {
  style?: StyleProp<ViewStyle>;
}

export default IProps;
