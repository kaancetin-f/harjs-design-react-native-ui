import React from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import useReducedMotion from "../../../libs/core/application/hooks/useReducedMotion";
import Shine from "../../../libs/infrastructure/shared/Shine";
import useStyles, { SHINE } from "./styles";

const Skeleton: React.FC<IProps> = ({ shape = "line", width, height, style, ...attributes }) => {
  // hooks
  const styles = useStyles();
  const reducedMotion = useReducedMotion();

  // refs
  const _skeletonStyle: StyleProp<ViewStyle>[] = [styles.root, styles[shape]];
  if (width !== undefined) _skeletonStyle.push({ width });
  // Daire kare oranını korur
  if (height !== undefined) _skeletonStyle.push({ height });
  else if (shape === "circle" && width !== undefined) _skeletonStyle.push({ height: "auto", aspectRatio: 1 });
  _skeletonStyle.push(style);

  return (
    <View aria-hidden {...attributes} style={_skeletonStyle}>
      {reducedMotion ? null : <Shine {...SHINE} style={styles.shine} />}
    </View>
  );
};

Skeleton.displayName = "Skeleton";
export default Skeleton;
