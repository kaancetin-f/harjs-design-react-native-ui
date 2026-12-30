import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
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
  // Öğeler eşit genişliktedir. Metinler belliyse her öğe en uzun metin kadar yer ister, böylece genişlik verilmeyen
  // kontrolde metin kısalmaz
  const icon = size === "sm" ? iconSize.sm : iconSize.md;
  const sizer =
    options.every(({ label }) => typeof label === "string" || typeof label === "number") &&
    options.every((option) => Boolean(option.icon) === Boolean(options[0]?.icon))
      ? options.map(({ label }) => String(label)).join("\n")
      : undefined;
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
            // Gizli ölçü metni ada karışmasın
            accessibilityLabel={option.accessibilityLabel ?? (sizer ? String(option.label) : undefined)}
            disabled={isDisabled}
            hitSlop={{ top: SMALL_SLOP, bottom: SMALL_SLOP }}
            onPress={() => {
              if (!selected) setCurrent(option.value);
            }}
            style={({ pressed }) => [
              styles.option,
              sizer ? undefined : styles.equal,
              pressed && !selected ? styles.pressed : undefined,
            ]}
          >
            <GraphicContext.Provider
              value={{
                color: isDisabled ? color.iconDisabled : selected ? color.iconPrimary : color.iconSecondary,
                size: icon,
              }}
            >
              <View style={styles.label}>
                <View style={styles.content}>
                  {option.icon}
                  <TextContent numberOfLines={1} style={_textStyle}>
                    {option.label}
                  </TextContent>
                </View>
                {sizer ? (
                  <View aria-hidden style={[styles.sizer, option.icon ? { paddingLeft: icon + space[4] } : undefined]}>
                    <Text style={[styles.text, styles.selected]}>{sizer}</Text>
                  </View>
                ) : null}
              </View>
            </GraphicContext.Provider>
          </Pressable>
        );
      })}
    </View>
  );
};

SegmentedControl.displayName = "SegmentedControl";
export default SegmentedControl;
