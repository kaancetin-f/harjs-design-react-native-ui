import React from "react";
import { View } from "react-native";
import type { ViewStyle } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";
import type { AccordionIndicator } from "./IProps";
import { Icon } from "../../icons";
import useStyles, { ICON, motion, reveal } from "./styles";

type IndicatorProps = { type: AccordionIndicator; open: boolean; color: string };

const Indicator: React.FC<IndicatorProps> = ({ type, open, color }) => {
  // hooks
  const styles = useStyles();
  const reducedMotion = useReducedMotion();

  // variables
  const transition = (reducedMotion ? undefined : motion) as ViewStyle | undefined;

  if (type === "plus-minus") {
    // Dikey çizgi yatayın üstüne döner, artı eksiye dönüşür
    return (
      <Animated.View aria-hidden style={styles.indicator}>
        <Animated.View style={[styles.bar, { backgroundColor: color }]} />
        <Animated.View
          style={[
            styles.bar,
            { backgroundColor: color, transform: [{ rotate: open ? "180deg" : "90deg" }] },
            transition,
          ]}
        />
      </Animated.View>
    );
  }

  if (type === "chevron-close") {
    // Kapalıyken çarpının yalnız üst yarısı görünür ve aşağı bakan ok gibi durur; açılınca tamamı görünür
    return (
      <View aria-hidden style={styles.indicator}>
        <Animated.View
          style={[styles.clip, { height: open ? ICON : ICON / 2 }, reducedMotion ? undefined : (reveal as ViewStyle)]}
        >
          <View style={styles.indicator}>
            <Icon icon="X" size={ICON} color={color} />
          </View>
        </Animated.View>
      </View>
    );
  }

  // variables
  // Chevron açılınca aşağı bakar, artı 45 derece dönüp çarpı olur
  const angle = type === "plus" ? "45deg" : "90deg";

  return (
    <Animated.View
      aria-hidden
      style={[styles.indicator, { transform: [{ rotate: open ? angle : "0deg" }] }, transition]}
    >
      <Icon icon={type === "plus" ? "Add" : "CaretRight"} size={ICON} color={color} />
    </Animated.View>
  );
};

Indicator.displayName = "Accordion.Indicator";
export default Indicator;
