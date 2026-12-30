import { palette, radius, space, stroke } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import { fontSize, letterSpacing, lineHeight } from "../../../assets/tokens/typography";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import type { Sizes } from "../../../libs/infrastructure/types";

const chip = (
  height: keyof typeof space,
  px: keyof typeof space,
  gap: keyof typeof space,
  font: keyof typeof fontSize,
  line: keyof typeof lineHeight,
  button: keyof typeof space,
  icon: keyof typeof iconSize,
  inset: number,
) => ({
  height: space[height],
  px: space[px],
  gap: space[gap],
  text: {
    fontSize: fontSize[font],
    lineHeight: lineHeight[line],
    letterSpacing: fontSize[font] * letterSpacing["minus-1"],
  },
  button: space[button],
  icon: iconSize[icon],
  inset,
  image: space[height] - inset * 2,
});

// sm ve md Figma ölçüleri (24 / 32); diğerleri aynı oranla genişletildi
export const CHIP_SIZE: Record<Sizes, ReturnType<typeof chip>> = {
  xs: chip(20, 6, 4, 12, 16, 16, "xs", stroke[2]),
  sm: chip(24, 8, 4, 12, 16, 16, "xs", stroke[2]),
  md: chip(32, 12, 6, 14, 20, 20, "sm", stroke[3]),
  lg: chip(40, 16, 8, 16, 24, 24, "md", stroke[3]),
  xl: chip(48, 20, 8, 16, 24, 24, "md", stroke[4]),
  "2xl": chip(56, 24, 8, 18, 24, 24, "md", stroke[4]),
};

export const CUSTOM_TEXT = palette.black;

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-start",
      maxWidth: "100%",
      borderWidth: stroke[1],
    },
    dashed: { borderStyle: "dashed" },
    image: { overflow: "hidden", backgroundColor: theme.color.backgroundSubtle },
    remove: { alignItems: "center", justifyContent: "center", borderRadius: radius.full },
  }),
  ...textStyles({ label: { flexShrink: 1 } }),
}));

export default useStyles;
