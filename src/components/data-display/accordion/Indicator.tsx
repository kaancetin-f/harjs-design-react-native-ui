import React from "react";
import { Animated, View } from "react-native";
import type { AccordionIndicator } from "./IProps";
import { duration, ease } from "../../../assets/tokens/scale";
import useReducedMotion from "../../../libs/core/application/hooks/useReducedMotion";
import useTransition from "../../../libs/core/application/hooks/useTransition";
import { Icon } from "../../icons";
import useStyles, { ICON } from "./styles";

type IndicatorProps = { type: AccordionIndicator; open: boolean; color: string };

const Indicator: React.FC<IndicatorProps> = ({ type, open, color }) => {
  // hooks
  const styles = useStyles();
  const reducedMotion = useReducedMotion();
  const progress = useTransition(open ? 1 : 0, {
    duration: duration[220],
    curve: ease.standard,
    animated: !reducedMotion,
    // Yükseklik geçişini yerel sürücü taşımaz
    native: type !== "chevron-close",
  });

  // methods
  const rotation = (from: string, to: string) => ({
    transform: [{ rotate: progress.interpolate({ inputRange: [0, 1], outputRange: [from, to] }) }],
  });

  if (type === "plus-minus") {
    // Dikey çizgi yatayın üstüne döner, artı eksiye dönüşür
    return (
      <View aria-hidden style={styles.indicator}>
        <View style={[styles.bar, { backgroundColor: color }]} />
        <Animated.View style={[styles.bar, { backgroundColor: color }, rotation("90deg", "180deg")]} />
      </View>
    );
  }

  if (type === "chevron-close") {
    // Kapalıyken çarpının yalnız üst yarısı görünür ve aşağı bakan ok gibi durur; açılınca tamamı görünür
    return (
      <View aria-hidden style={styles.indicator}>
        <Animated.View
          style={[styles.clip, { height: progress.interpolate({ inputRange: [0, 1], outputRange: [ICON / 2, ICON] }) }]}
        >
          <View style={styles.indicator}>
            <Icon icon="X" size={ICON} color={color} />
          </View>
        </Animated.View>
      </View>
    );
  }

  // Chevron açılınca aşağı bakar, artı 45 derece dönüp çarpı olur
  return (
    <Animated.View aria-hidden style={[styles.indicator, rotation("0deg", type === "plus" ? "45deg" : "90deg")]}>
      <Icon icon={type === "plus" ? "Add" : "CaretRight"} size={ICON} color={color} />
    </Animated.View>
  );
};

Indicator.displayName = "Accordion.Indicator";
export default Indicator;
