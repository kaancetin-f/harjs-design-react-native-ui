import React from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import useStyles, { SPINNER_SIZE } from "./styles";
import Track from "./Track";

const Spinner: React.FC<IProps> = ({ size = "md", status = "primary", label = "Loading", style, ...attributes }) => {
  // hooks
  const styles = useStyles();

  // refs
  const _spinnerStyle: StyleProp<ViewStyle>[] = [styles.root, style];

  // variables
  const decorative = label === "";

  return (
    <View
      accessible={!decorative}
      accessibilityRole={decorative ? undefined : "progressbar"}
      accessibilityLabel={decorative ? undefined : label}
      accessibilityState={decorative ? undefined : { busy: true }}
      accessibilityLiveRegion={decorative ? undefined : "polite"}
      accessibilityElementsHidden={decorative}
      importantForAccessibility={decorative ? "no-hide-descendants" : undefined}
      {...attributes}
      style={_spinnerStyle}
    >
      <Track {...SPINNER_SIZE[size]} color={styles.status[status]} />
    </View>
  );
};

Spinner.displayName = "Spinner";
export default Spinner;
