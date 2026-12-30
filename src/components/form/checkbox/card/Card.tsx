import React, { useContext, useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { palette, radius, space } from "../../../../assets/tokens/primitives";
import { GraphicContext } from "../../../../libs/core/application/contexts/Graphic";
import useTheme from "../../../../libs/core/application/hooks/useTheme";
import COLOR from "../../../../libs/infrastructure/shared/COLOR";
import ValidationText from "../../../../libs/infrastructure/shared/ValidationText";
import type { Color, Variants } from "../../../../libs/infrastructure/types";
import { ColumnsContext } from "../group/Layout";
import Control from "../Control";
import { cardColors } from "./helpers";
import type IProps from "./IProps";
import useStyles from "./styles";

type CardProps = {
  type: "checkbox" | "radio";
  checked: boolean;
  invalid?: boolean;
  onPress: () => void;
} & Omit<IProps, "checked" | "defaultChecked" | "onChange">;

/** Checkbox.Card ve Radio.Card'ın ortak gövdesi. Kartın tamamı dokunma alanıdır. */
const Card: React.FC<CardProps> = ({
  type,
  checked,
  invalid = false,
  onPress,
  title,
  description,
  icon,
  variant = "outlined",
  color = "white",
  border = { radius: "6" },
  size = "sm",
  orientation = "vertical",
  validation,
  disabled = false,
  style,
  ...attributes
}) => {
  // states
  const [pressed, setPressed] = useState(false);

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const inColumns = useContext(ColumnsContext);

  // variables
  const failed = invalid || Boolean(validation?.text);
  const cardVariant: Variants = disabled ? "surface-borderless" : variant;
  const cardColor: Color = failed ? "red" : disabled ? "gray" : color;
  const colors = cardColors(cardVariant, cardColor, checked, pressed, theme);
  const text = disabled ? theme.color.textTertiary : colors.text;
  const onSolid = cardVariant === "filled" && cardColor !== "white";
  // Nötr (white) kart tasarım sistemindeki gibi standart Brand kontrolü kullanır
  const controlColor: Color = failed ? "red" : disabled ? "gray" : color === "white" ? "primary" : color;
  const lined = color !== "white" && (variant === "outlined" || variant === "dashed");
  const controlVariant: Variants = disabled ? "surface-borderless" : lined ? variant : "filled";

  // refs
  const _cardStyle: StyleProp<ViewStyle>[] = [
    styles.card,
    { backgroundColor: colors.background, borderColor: colors.border, borderRadius: radius[border.radius] },
  ];
  if (cardVariant === "dashed") _cardStyle.push(styles.dashed);
  if (icon) _cardStyle.push(styles.withIcon, inColumns ? undefined : styles.standalone);

  const _contentStyle: StyleProp<ViewStyle>[] = [styles.content];
  if (orientation === "horizontal") _contentStyle.push(styles.horizontal);
  if (icon) _contentStyle.push(styles.centered);

  const _controlStyle: StyleProp<ViewStyle>[] = [styles.control];
  if (icon) _controlStyle.push(styles.corner);
  if (onSolid)
    _controlStyle.push({
      borderColor: palette.white,
      backgroundColor: checked ? palette.white : COLOR.Alpha(palette.white, 22),
    });

  return (
    <View style={[styles.root, style]}>
      <Pressable
        accessibilityRole={type}
        accessibilityState={{ checked, disabled }}
        accessibilityLabel={title}
        accessibilityHint={description}
        {...attributes}
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={_cardStyle}
      >
        <Control
          type={type}
          checked={checked}
          pressed={pressed}
          disabled={disabled}
          invalid={failed && !onSolid}
          variant={onSolid ? "outlined" : controlVariant}
          color={controlColor}
          size={size}
          markColor={onSolid ? colors.background : undefined}
          style={_controlStyle}
        />
        <GraphicContext.Provider value={{ color: text, size: space[24] }}>
          <View style={_contentStyle}>
            {icon}
            {title ? (
              <Text style={[styles.title, { color: text }, icon ? styles.center : undefined]}>{title}</Text>
            ) : null}
            {description ? (
              <Text
                style={[
                  styles.description,
                  { color: cardColor === "white" ? theme.color.textSecondary : text },
                  icon ? styles.center : undefined,
                ]}
              >
                {description}
              </Text>
            ) : null}
          </View>
        </GraphicContext.Provider>
      </Pressable>
      <ValidationText text={validation?.text} />
    </View>
  );
};

Card.displayName = "Checkbox.CardBody";
export default Card;
