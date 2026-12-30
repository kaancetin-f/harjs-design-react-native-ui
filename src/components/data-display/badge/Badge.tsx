import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { radius } from "../../../assets/tokens/primitives";
import { TOUCH_TARGET } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import { toneColors } from "../../../libs/infrastructure/shared/toneColors";
import { DEFAULT_OVERFLOW_COUNT, formatBadgeCount, shouldShowBadgeCount } from "./helpers";
import Mark from "./Mark";
import useStyles, { BADGE_ICON, BADGE_SIZE } from "./styles";

const Badge: React.FC<IProps> = ({
  children,
  variant = "surface",
  status,
  color,
  size = "md",
  border = { radius: "full" },
  text,
  count,
  dot,
  icon,
  upperCase,
  disabled,
  config,
  onPress,
  style,
  ...attributes
}) => {
  // states
  const [pressed, setPressed] = useState(false);

  // hooks
  const styles = useStyles();
  const tones = useTones();

  // variables
  const metrics = BADGE_SIZE[size];
  const showCount = shouldShowBadgeCount(count, config?.showZero);
  const markLabel =
    showCount && !dot
      ? formatBadgeCount(count as number | string, config?.overflowCount ?? DEFAULT_OVERFLOW_COUNT)
      : undefined;
  const label = text && upperCase ? text.toLocaleUpperCase() : text;
  // color verilirse palet rengi, yoksa durum tonu kullanılır; durumsuz sayaç kırmızı, durumsuz etiket nötrdür
  const countTone = color ? tones.color[color] : tones.status[status ?? "danger"];
  const statusTone = color ? tones.color[color] : tones.status[status ?? "secondary"];
  const pulsing = !color && status === "information";
  const corner = radius[border.radius];

  if (hasContent(children)) {
    const [x, y] = config?.offset ?? [0, 0];

    return (
      <View {...attributes} style={[styles.host, disabled ? styles.disabled : undefined, style]}>
        {children}
        {dot || showCount ? (
          <Mark
            outlined
            tone={countTone}
            size={size}
            radius={corner}
            label={markLabel}
            pulsing={pulsing}
            style={[
              styles.overlay,
              { transform: [{ translateX: "50%" }, { translateY: "-50%" }, { translateX: x }, { translateY: y }] },
            ]}
          />
        ) : null}
      </View>
    );
  }

  // İkonsuz rozet, solunda durum noktası ya da sayaç olan metindir
  if (!icon?.element) {
    if (!dot && !showCount && !label && !status) return null;

    return (
      <View
        {...attributes}
        accessible
        style={[styles.status, { gap: metrics.labelGap }, disabled ? styles.disabled : undefined, style]}
      >
        <Mark
          tone={markLabel !== undefined && !label ? countTone : statusTone}
          size={size}
          radius={corner}
          label={markLabel}
          pulsing={pulsing}
        />
        {label ? <Text style={[styles.label, metrics.label]}>{label}</Text> : null}
      </View>
    );
  }

  // variables
  const colors = toneColors(variant, statusTone, pressed);

  // refs
  const _tokenStyle: StyleProp<ViewStyle>[] = [
    styles.token,
    {
      height: metrics.token,
      gap: metrics.tokenGap,
      paddingHorizontal: label ? metrics.tokenPadding : 0,
      borderRadius: corner,
      backgroundColor: colors.background,
      borderColor: colors.border,
    },
  ];
  if (!label) _tokenStyle.push({ width: metrics.token });
  if (variant === "dashed") _tokenStyle.push(styles.dashed);
  if (disabled) _tokenStyle.push(styles.disabled);
  _tokenStyle.push(style);

  // variables
  const body = (
    <GraphicContext.Provider value={{ color: colors.icon, size: BADGE_ICON }}>
      {icon?.position === "end" ? null : icon?.element}
      {label ? (
        <Text numberOfLines={1} style={[styles.count, metrics.font, { color: colors.text }]}>
          {label}
        </Text>
      ) : null}
      {icon?.position === "end" ? icon.element : null}
    </GraphicContext.Provider>
  );

  if (!onPress) {
    return (
      <View {...attributes} style={_tokenStyle}>
        {body}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={(TOUCH_TARGET - metrics.token) / 2}
      {...attributes}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={_tokenStyle}
    >
      {body}
    </Pressable>
  );
};

Badge.displayName = "Badge";
export default Badge;
