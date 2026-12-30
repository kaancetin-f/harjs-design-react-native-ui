import React from "react";
import type { ReactElement } from "react";
import { Text, View } from "react-native";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import { radius, space } from "../../../assets/tokens/primitives";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import type { BorderRadiuses } from "../../../libs/infrastructure/types";
import useStyles, { haloShadow, ICON_RATIO, LABEL_BOX, type sliderColors } from "./styles";

type ThumbProps = {
  size: number;
  corner: BorderRadiuses;
  active: boolean;
  colors: ReturnType<typeof sliderColors>;
  icon?: ReactElement;
  /** Verilirse tutamağın üstünde (dikeyde yanında) değer balonu gösterilir. */
  bubble?: string;
  horizontal: boolean;
  style: StyleProp<ViewStyle>;
} & Omit<ViewProps, "style" | "children">;

const Thumb: React.FC<ThumbProps> = ({
  size,
  corner,
  active,
  colors,
  icon,
  bubble,
  horizontal,
  style,
  ...attributes
}) => {
  // hooks
  const styles = useStyles();

  // refs
  const _thumbStyle: StyleProp<ViewStyle>[] = [
    styles.thumb,
    {
      width: size,
      height: size,
      borderRadius: radius[corner],
      backgroundColor: colors.thumb,
      borderColor: colors.border,
    },
  ];
  if (active) _thumbStyle.push(styles.thumbActive, { boxShadow: haloShadow(colors.halo) });
  _thumbStyle.push(style);

  const _bubbleStyle: StyleProp<ViewStyle>[] = [
    styles.bubbleBox,
    horizontal ? { bottom: size + space[2], width: LABEL_BOX } : { start: size + space[2] },
  ];

  return (
    <View accessible accessibilityRole="adjustable" {...attributes} style={_thumbStyle}>
      {bubble ? (
        <View style={_bubbleStyle}>
          <View style={styles.bubble}>
            <Text numberOfLines={1} style={styles.bubbleText}>
              {bubble}
            </Text>
          </View>
        </View>
      ) : null}
      {icon ? (
        <GraphicContext.Provider value={{ color: colors.icon, size: size * ICON_RATIO }}>{icon}</GraphicContext.Provider>
      ) : null}
    </View>
  );
};

Thumb.displayName = "Slider.Thumb";
export default Thumb;
