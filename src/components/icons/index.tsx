import React, { useContext } from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
import { GraphicContext } from "../../libs/core/application/contexts/Graphic";
import useTheme from "../../libs/core/application/hooks/useTheme";
import type { Icons } from "../../libs/infrastructure/types";
import { iconSize } from "../../assets/tokens/scale";
import { ICON_PATHS } from "./paths";

export type IconProps = {
  icon: Icons;
  size?: number;
  /** Verilmezse içinde bulunduğu bileşenin rengi, o da yoksa Icon/primary kullanılır. */
  color?: string;
} & Omit<SvgProps, "children" | "color" | "width" | "height" | "viewBox">;

const Icon: React.FC<IconProps> = ({ icon, size, color, ...attributes }) => {
  // hooks
  const theme = useTheme();
  const graphic = useContext(GraphicContext);

  // variables
  const d = ICON_PATHS[icon];
  const resolvedSize = size ?? graphic.size ?? iconSize.sm;

  if (!d) return null;

  return (
    <Svg
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      {...attributes}
      viewBox="0 0 256 256"
      width={resolvedSize}
      height={resolvedSize}
    >
      <Path d={d} fill={color ?? graphic.color ?? theme.color.iconPrimary} />
    </Svg>
  );
};

Icon.displayName = "Icon";

export { Icon };
export default Icon;
