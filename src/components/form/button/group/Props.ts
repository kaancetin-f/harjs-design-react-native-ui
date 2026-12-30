import type { ReactElement } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import type IButtonProps from "../IProps";

type Props = {
  children: ReactElement<IButtonProps> | ReactElement<IButtonProps>[];
  style?: StyleProp<ViewStyle>;
} & Omit<IButtonProps, "children" | "style" | "ref">;

export default Props;
