import React from "react";
import { Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type { IRibbonProps } from "./IProps";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import useStyles from "./styles";

const BadgeRibbon: React.FC<IRibbonProps> = ({
  children,
  text,
  status = "danger",
  color,
  placement = "end",
  disabled,
  style,
}) => {
  // hooks
  const styles = useStyles();
  const tones = useTones();

  // variables
  const tone = color ? tones.color[color] : tones.status[status];
  const atEnd = placement === "end";

  // refs
  const _hostStyle: StyleProp<ViewStyle>[] = [styles.ribbonHost, disabled ? styles.disabled : undefined, style];

  return (
    <View style={_hostStyle}>
      {children}
      <View style={[styles.ribbon, atEnd ? styles.ribbonEnd : styles.ribbonStart, { backgroundColor: tone.solid }]}>
        <Text numberOfLines={1} style={[styles.count, { color: tone.onSolid }]}>
          {text}
        </Text>
      </View>
      <View
        aria-hidden
        style={[styles.fold, atEnd ? styles.foldEnd : styles.foldStart, { borderTopColor: tone.solidPressed }]}
      />
    </View>
  );
};

BadgeRibbon.displayName = "Badge.Ribbon";
export default BadgeRibbon;
