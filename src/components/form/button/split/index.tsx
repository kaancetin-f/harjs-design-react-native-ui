import React, { useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import type { ViewStyle } from "react-native";
import { stroke } from "../../../../assets/tokens/primitives";
import { iconSize } from "../../../../assets/tokens/scale";
import useLocale from "../../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../../libs/core/application/hooks/useTheme";
import ButtonEN from "../../../../libs/core/application/locales/button/en";
import ButtonTR from "../../../../libs/core/application/locales/button/tr";
import COLOR from "../../../../libs/infrastructure/shared/COLOR";
import { Icon } from "../../../icons";
import Button from "../Button";
import type IButtonProps from "../IProps";
import Menu from "../Menu";
import type IProps from "./IProps";

const styles = StyleSheet.create({
  root: { flexDirection: "row" },
  main: { flexShrink: 1, borderTopRightRadius: 0, borderBottomRightRadius: 0 },
  grow: { flexGrow: 1, flexBasis: 0 },
  arrow: { marginLeft: -stroke[1], borderTopLeftRadius: 0, borderBottomLeftRadius: 0 },
});

const ButtonSplit: React.FC<IProps> = ({
  children,
  variant = "outlined",
  color = "gray",
  size,
  border,
  upperCase,
  disabled,
  loading,
  fullWidth,
  config,
  style,
  onPress,
  ...attributes
}) => {
  // states
  const [open, setOpen] = useState(false);

  // hooks
  const theme = useTheme();
  const t = useLocale(config?.locale, ButtonTR, ButtonEN);

  // variables
  const label: ReactNode[] = [];
  const items: ReactElement<IButtonProps>[] = [];
  React.Children.toArray(children).forEach((child) => {
    const isButton = React.isValidElement(child) && (child.type as { displayName?: string }).displayName === "Button";
    if (isButton) items.push(child as ReactElement<IButtonProps>);
    else label.push(child);
  });
  // Dolu zeminde iki parça arasında ince ayraç kalır
  const divider =
    variant === "filled"
      ? { borderLeftColor: color === "white" ? theme.color.borderDefault : COLOR.Alpha(theme.color.textOnDark, 30) }
      : undefined;

  return (
    <Menu
      open={open}
      onChange={setOpen}
      items={items}
      itemProps={{ upperCase }}
      containerStyle={[fullWidth ? { alignSelf: "stretch" } : undefined, style]}
    >
      <View style={styles.root as ViewStyle}>
        <Button
          {...attributes}
          variant={variant}
          color={color}
          size={size}
          border={border}
          upperCase={upperCase}
          disabled={disabled}
          loading={loading}
          config={config}
          onPress={onPress}
          style={[styles.main as ViewStyle, fullWidth ? (styles.grow as ViewStyle) : undefined]}
        >
          {label}
        </Button>
        <Button
          variant={variant}
          color={color}
          size={size}
          border={border}
          disabled={disabled || loading}
          shape="square"
          accessibilityLabel={config?.menuLabel ?? t("Button.Menu")}
          accessibilityState={{ expanded: open }}
          icon={{ element: <Icon icon="ChevronDown" size={iconSize.md} /> }}
          onPress={() => setOpen((current) => !current)}
          style={[styles.arrow as ViewStyle, divider]}
        />
      </View>
    </Menu>
  );
};

ButtonSplit.displayName = "Button.Split";
export default ButtonSplit;
