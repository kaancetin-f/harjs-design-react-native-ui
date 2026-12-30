import React from "react";
import type { ReactElement } from "react";
import { StyleSheet, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IButtonProps from "../IProps";
import type Props from "./Props";
import { radius, stroke } from "../../../../assets/tokens/primitives";

// Bitişik butonlar ortak kenarlığı paylaşır, yalnız dış köşeler yuvarlaktır
const styles = StyleSheet.create({
  root: { flexDirection: "row", alignSelf: "flex-start", maxWidth: "100%" },
  item: { marginLeft: -stroke[1], borderRadius: radius[0] },
  first: { marginLeft: 0 },
});

const ButtonGroup: React.FC<Props> = ({
  children,
  variant = "outlined",
  color = "gray",
  accessibilityLabel,
  style,
  ...groupProps
}) => {
  // refs
  const _groupStyle: StyleProp<ViewStyle>[] = [styles.root as ViewStyle, style];

  // variables
  const corner = radius[groupProps.border?.radius ?? "4"];
  const buttons = React.Children.toArray(children).filter((child): child is ReactElement<IButtonProps> =>
    React.isValidElement(child),
  );

  return (
    <View role="group" accessibilityLabel={accessibilityLabel} style={_groupStyle}>
      {buttons.map((button, index) =>
        React.cloneElement(button, {
          variant,
          color,
          ...groupProps,
          ...button.props,
          style: [
            styles.item as ViewStyle,
            index === 0
              ? { ...(styles.first as ViewStyle), borderTopLeftRadius: corner, borderBottomLeftRadius: corner }
              : undefined,
            index === buttons.length - 1
              ? { borderTopRightRadius: corner, borderBottomRightRadius: corner }
              : undefined,
            button.props.style,
          ],
        }),
      )}
    </View>
  );
};

ButtonGroup.displayName = "Button.Group";
export default ButtonGroup;
