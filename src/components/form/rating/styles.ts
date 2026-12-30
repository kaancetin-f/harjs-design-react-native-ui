import { opacity, space } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { RatingSize } from "./IProps";

export const RATING_SIZE: Record<RatingSize, { item: number; text: "caption-lg" | "body-md" | "body-lg" }> = {
  xs: { item: iconSize.sm, text: "caption-lg" },
  sm: { item: iconSize.md, text: "body-md" },
  md: { item: iconSize.lg, text: "body-md" },
  lg: { item: iconSize.xl, text: "body-lg" },
};

/** Emoji glifi yazı boyutundan geniştir; ikonla aynı alana sığsın. */
export const GLYPH_RATIO = 0.8;

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { alignItems: "flex-start", gap: space[4] },
    control: { flexDirection: "row" },
    shape: { position: "absolute", top: 0, start: 0, alignItems: "center", justifyContent: "center" },
    clip: { position: "absolute", top: 0, start: 0, overflow: "hidden" },
    disabled: { opacity: opacity.disabled },
    empty: { opacity: opacity.disabled },
  }),
  ...textStyles({
    label: { color: theme.color.textPrimary },
    description: { color: theme.color.textSecondary },
    disabledText: { color: theme.color.textDisabled },
  }),
  labelType: {
    "caption-lg": type(theme, "caption-lg"),
    "body-md": type(theme, "body-md"),
    "body-lg": type(theme, "body-lg"),
  },
}));

export default useStyles;
