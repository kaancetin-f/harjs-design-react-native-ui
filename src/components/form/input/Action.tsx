import React from "react";
import { Pressable } from "react-native";
import type { PressableProps } from "react-native";
import { space } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import type { Icons } from "../../../libs/infrastructure/types";
import { Icon } from "../../icons";
import useStyles from "./styles";

type ActionProps = { icon: Icons; size?: number } & Omit<PressableProps, "style" | "children">;

/** Alanın içindeki küçük düğme: temizle, parolayı göster. */
const Action: React.FC<ActionProps> = ({ icon, size = iconSize.sm, ...attributes }) => {
  // hooks
  const styles = useStyles();

  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={space[10]}
      {...attributes}
      style={({ pressed }) => [styles.action, pressed ? styles.actionPressed : undefined]}
    >
      <Icon icon={icon} size={size} />
    </Pressable>
  );
};

Action.displayName = "Input.Action";
export default Action;
