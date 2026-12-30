import React, { useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { Pressable, Text } from "react-native";
import type IButtonProps from "./IProps";
import { opacity, radius, space } from "../../../assets/tokens/primitives";
import { iconSize, size, TOUCH_TARGET } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import Anchored from "../../../libs/infrastructure/shared/overlay/Anchored";
import { placeMenu } from "../../../libs/infrastructure/shared/overlay/position";
import { floating } from "../../../libs/infrastructure/shared/overlay/surface";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import { type } from "../../../libs/infrastructure/shared/TYPE";

type MenuItem = ReactElement<IButtonProps>;

type MenuProps = {
  open: boolean;
  onChange: (open: boolean) => void;
  items: MenuItem[];
  /** Öğelerde verilmeyen ortak değerler */
  itemProps?: Pick<IButtonProps, "color" | "upperCase" | "icon">;
  containerStyle?: IButtonProps["style"];
  children: ReactNode;
};

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    menu: { ...floating(theme), width: size[280], padding: space[4], borderRadius: radius[12] },
    item: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[12],
      minHeight: TOUCH_TARGET,
      paddingVertical: space[8],
      paddingHorizontal: space[12],
      borderRadius: radius[4],
    },
    disabled: { opacity: opacity.disabled },
  }),
  neutral: { text: theme.color.textPrimary, icon: theme.color.iconSecondary },
  ...textStyles({ label: { ...type(theme, "body-md"), flexShrink: 1 } }),
}));

/** Button.Action ve Button.Split'in açılan menüsü. Çocuk Button'lar satır olarak çizilir. */
const Menu: React.FC<MenuProps> = ({ open, onChange, items, itemProps, containerStyle, children }) => {
  // states
  const [pressed, setPressed] = useState<number>();

  // hooks
  const styles = useStyles();
  const tones = useTones();

  return (
    <Anchored
      open={open}
      onChange={onChange}
      trigger={children}
      bindTrigger={false}
      place={placeMenu}
      gap={space[6]}
      animated={false}
      accessibilityRole="menu"
      containerStyle={containerStyle}
      panelStyle={styles.menu}
    >
      {() =>
        items.map((item, index) => {
          const props = { ...itemProps, ...item.props };
          const { color = "gray", icon, upperCase, onPress, accessibilityLabel, testID } = props;
          const disabled = Boolean(props.disabled || props.loading);
          const tone = color === "gray" ? styles.neutral : tones.color[color];
          const pressedColor = tones.color[color].a12;

          return (
            <Pressable
              key={item.key ?? index}
              testID={testID}
              accessibilityRole="menuitem"
              accessibilityLabel={accessibilityLabel}
              accessibilityState={{ disabled }}
              disabled={disabled}
              onPressIn={() => setPressed(index)}
              onPressOut={() => setPressed(undefined)}
              onPress={(event) => {
                onChange(false);
                onPress?.(event);
              }}
              style={[
                styles.item,
                pressed === index ? { backgroundColor: pressedColor } : undefined,
                disabled ? styles.disabled : undefined,
              ]}
            >
              <GraphicContext.Provider value={{ color: tone.icon, size: iconSize.md }}>
                {icon?.position === "end" ? null : icon?.element}
                {React.Children.toArray(props.children).map((child, order) =>
                  typeof child === "string" || typeof child === "number" ? (
                    <Text key={`text-${order}`} style={[styles.label, { color: tone.text }]}>
                      {upperCase ? String(child).toLocaleUpperCase() : child}
                    </Text>
                  ) : (
                    child
                  ),
                )}
                {icon?.position === "end" ? icon.element : null}
              </GraphicContext.Provider>
            </Pressable>
          );
        })
      }
    </Anchored>
  );
};

Menu.displayName = "Button.Menu";
export default Menu;
