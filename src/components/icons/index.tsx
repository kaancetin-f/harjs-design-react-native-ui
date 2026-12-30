import React, { useContext } from "react";
import { Image } from "react-native";
import type { ImageProps } from "react-native";
import { ICON_IMAGES } from "../../assets/images";
import { iconSize } from "../../assets/tokens/scale";
import { GraphicContext } from "../../libs/core/application/contexts/Graphic";
import useTheme from "../../libs/core/application/hooks/useTheme";
import { toImageSource } from "../../libs/infrastructure/shared/IMAGE";
import type { Icons } from "../../libs/infrastructure/types";

export type IconProps = {
  icon: Icons;
  size?: number;
  /** Verilmezse içinde bulunduğu bileşenin rengi, o da yoksa Icon/primary kullanılır. */
  color?: string;
} & Omit<ImageProps, "children" | "source" | "src" | "srcSet" | "tintColor" | "width" | "height" | "resizeMode">;

const Icon: React.FC<IconProps> = ({ icon, size, color, style, ...attributes }) => {
  // hooks
  const theme = useTheme();
  const graphic = useContext(GraphicContext);

  // variables
  const source = ICON_IMAGES[icon];
  const resolvedSize = size ?? graphic.size ?? iconSize.sm;

  if (!source) return null;

  return (
    <Image
      aria-hidden
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      fadeDuration={0}
      {...attributes}
      source={toImageSource(source)}
      resizeMode="contain"
      tintColor={color ?? graphic.color ?? theme.color.iconPrimary}
      style={[{ width: resolvedSize, height: resolvedSize }, style]}
    />
  );
};

Icon.displayName = "Icon";

export { Icon };
export default Icon;
