import React from "react";
import type { ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { radius } from "../../../assets/tokens/primitives";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import type { Border, Sizes } from "../../../libs/infrastructure/types";
import Button from "../button/Button";
import type ButtonProps from "../button/IProps";
import { Icon } from "../../icons";
import { AddonContext } from "./Field";
import useStyles, { cornerStyle, FIELD_SIZE } from "./styles";

type AddonProps = { side: "before" | "after"; size: Sizes; border: Border; children?: ReactNode };

/**
 * Alanın kenarındaki bölme. Metin ve ikon kendi zemininde durur; Button ve Select gibi öğeler
 * bölmenin tamamını kaplar ve dış köşeyi alanla aynı yuvarlar.
 */
const Addon: React.FC<AddonProps> = ({ side, size, border, children }) => {
  // hooks
  const styles = useStyles();

  // variables
  const metrics = FIELD_SIZE[size];
  const items = React.Children.toArray(children);
  const isPlain = items.every((item) => !React.isValidElement(item) || item.type === Icon);
  const joined = side === "before" ? styles.addonBefore : styles.addonAfter;
  const corners = cornerStyle(radius[border.radius], { left: side === "after", right: side === "before" });

  // refs
  const _addonStyle: StyleProp<ViewStyle>[] = isPlain
    ? [styles.addon, { paddingHorizontal: metrics.px, ...corners }, joined]
    : [styles.addonBare, joined];

  return (
    <AddonContext.Provider value={side}>
      <View style={_addonStyle}>
        <TextContent style={[styles.addonText, metrics.text]}>
          {items.map((item) =>
            React.isValidElement<ButtonProps>(item) && item.type === Button
              ? React.cloneElement(item, {
                  border,
                  style: [{ flexGrow: 1 }, corners, item.props.style],
                })
              : item,
          )}
        </TextContent>
      </View>
    </AddonContext.Provider>
  );
};

Addon.displayName = "Input.Addon";
export default Addon;
