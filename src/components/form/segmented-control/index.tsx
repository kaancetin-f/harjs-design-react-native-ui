import React, { useState } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { space } from "../../../assets/tokens/primitives";
import { controlSize, iconSize, TOUCH_TARGET } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import SlideIndicator from "../../../libs/infrastructure/shared/SlideIndicator";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import { indicatorRect } from "./helpers";
import useStyles from "./styles";

const SMALL_SLOP = (TOUCH_TARGET - controlSize.md) / 2 + space[4];

const SegmentedControl: React.FC<IProps> = ({
  options,
  value,
  defaultValue,
  onChange,
  size = "md",
  disabled = false,
  style,
  onLayout,
  ...attributes
}) => {
  // states
  const [track, setTrack] = useState<{ width: number; height: number }>();

  // hooks
  const { color } = useTheme();
  const styles = useStyles();
  const [current, setCurrent] = useControlled(
    value,
    defaultValue ?? options.find((option) => !option.disabled)?.value ?? "",
    onChange,
  );

  // variables
  const selectedIndex = options.findIndex((option) => option.value === current);

  // refs
  const _rootStyle: StyleProp<ViewStyle>[] = [styles.root];
  if (size === "sm") _rootStyle.push(styles.small);
  _rootStyle.push(style);

  return (
    <View
      accessibilityRole="radiogroup"
      {...attributes}
      onLayout={(event) => {
        const { width, height } = event.nativeEvent.layout;
        setTrack({ width, height });
        onLayout?.(event);
      }}
      style={_rootStyle}
    >
      <View pointerEvents="none" style={styles.line} />
      {track && selectedIndex >= 0 ? (
        <SlideIndicator
          rect={indicatorRect(selectedIndex, options.length, track, space[4], space[2])}
          style={styles.indicator}
        />
      ) : null}
      {options.map((option, index) => {
        const selected = index === selectedIndex;
        const isDisabled = Boolean(disabled || option.disabled);
        const _textStyle: StyleProp<TextStyle>[] = [styles.text];
        if (selected) _textStyle.push(styles.selected);
        if (isDisabled) _textStyle.push(styles.disabled);

        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected, disabled: isDisabled }}
            accessibilityLabel={option.accessibilityLabel}
            disabled={isDisabled}
            hitSlop={{ top: SMALL_SLOP, bottom: SMALL_SLOP }}
            onPress={() => {
              if (!selected) setCurrent(option.value);
            }}
            style={({ pressed }) => [styles.option, pressed && !selected ? styles.pressed : undefined]}
          >
            <GraphicContext.Provider
              value={{
                color: isDisabled ? color.iconDisabled : selected ? color.iconPrimary : color.iconSecondary,
                size: size === "sm" ? iconSize.sm : iconSize.md,
              }}
            >
              {option.icon}
              <TextContent numberOfLines={1} style={_textStyle}>
                {option.label}
              </TextContent>
            </GraphicContext.Provider>
          </Pressable>
        );
      })}
    </View>
  );
};

SegmentedControl.displayName = "SegmentedControl";
export default SegmentedControl;
