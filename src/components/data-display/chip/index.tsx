import React from "react";
import { Image, Pressable, Text, View } from "react-native";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import type IProps from "./IProps";
import type { ChipImage } from "./IProps";
import { radius } from "../../../assets/tokens/primitives";
import { TOUCH_TARGET } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import ChipEN from "../../../libs/core/application/locales/chip/en";
import ChipTR from "../../../libs/core/application/locales/chip/tr";
import { toImageSource } from "../../../libs/infrastructure/shared/IMAGE";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import { Icon } from "../../icons";
import { chipColors } from "./helpers";
import useStyles, { CHIP_SIZE, CUSTOM_TEXT } from "./styles";

const Chip: React.FC<IProps> = ({
  variant = "outlined",
  color = "primary",
  customColor,
  text,
  border = { radius: "full" },
  size = "md",
  icon,
  image,
  upperCase,
  fontWeight,
  onDelete,
  config,
  style,
  ...attributes
}) => {
  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const tone = useTones().color[color];
  const t = useLocale(config?.locale, ChipTR, ChipEN);

  // variables
  const metrics = CHIP_SIZE[size];
  const corner = radius[border.radius];
  const colors = customColor
    ? { background: customColor, border: "transparent", text: CUSTOM_TEXT, icon: CUSTOM_TEXT }
    : chipColors(variant, tone);
  const images = image ? (Array.isArray(image) ? image : [image]) : [];
  const startImage = images.find((item) => (item.position ?? "start") === "start");
  const endImage = images.find((item) => item.position === "end");

  // refs
  const _chipStyle: StyleProp<ViewStyle>[] = [
    styles.root,
    {
      height: metrics.height,
      gap: metrics.gap,
      paddingHorizontal: metrics.px,
      borderRadius: corner,
      backgroundColor: colors.background,
      borderColor: colors.border,
    },
  ];
  if (startImage) _chipStyle.push({ paddingLeft: metrics.inset });
  if (endImage && !onDelete) _chipStyle.push({ paddingRight: metrics.inset });
  if (variant === "dashed") _chipStyle.push(styles.dashed);
  _chipStyle.push(style);

  const _labelStyle: StyleProp<TextStyle>[] = [
    styles.label,
    metrics.text,
    theme.font("interface", fontWeight ?? "strong"),
    { color: colors.text },
  ];

  // methods
  const renderImage = (item: ChipImage) => (
    <View style={[styles.image, { width: metrics.image, height: metrics.image, borderRadius: corner }]}>
      <Image
        source={toImageSource(item.src)}
        alt={item.alt}
        resizeMode={item.fit ?? "cover"}
        style={{ width: "100%", height: "100%" }}
      />
    </View>
  );

  return (
    <View {...attributes} style={_chipStyle}>
      <GraphicContext.Provider value={{ color: colors.icon, size: metrics.icon }}>
        {startImage ? renderImage(startImage) : null}
        {icon?.position === "end" ? null : icon?.element}
        <Text numberOfLines={1} style={_labelStyle}>
          {upperCase ? text.toLocaleUpperCase() : text}
        </Text>
        {icon?.position === "end" ? icon.element : null}
        {endImage ? renderImage(endImage) : null}
        {onDelete ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={config?.delete?.label ?? `${t("Chip.Delete")}, ${text}`}
            hitSlop={(TOUCH_TARGET - metrics.button) / 2}
            onPress={onDelete}
            style={({ pressed }) => [
              styles.remove,
              { width: metrics.button, height: metrics.button },
              pressed && !customColor ? { backgroundColor: tone.a12 } : undefined,
            ]}
          >
            <Icon icon="X" />
          </Pressable>
        ) : null}
      </GraphicContext.Provider>
    </View>
  );
};

Chip.displayName = "Chip";
export default Chip;
