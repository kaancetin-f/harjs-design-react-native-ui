import { opacity, radius, space, stroke } from "../../../assets/tokens/primitives";
import { controlSize, iconSize, TOUCH_TARGET } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { CheckboxSize } from "./Props";

type ChoiceMetrics = { box: number; mark: number; text: "caption-lg" | "body-md" | "body-lg"; hint: "caption-lg" | "body-md" };

export const CHOICE_SIZE: Record<CheckboxSize, ChoiceMetrics> = {
  xs: { box: iconSize.sm, mark: iconSize.xs, text: "caption-lg", hint: "caption-lg" },
  sm: { box: iconSize.md, mark: space[12], text: "body-md", hint: "body-md" },
  md: { box: iconSize.lg, mark: iconSize.sm, text: "body-lg", hint: "body-md" },
};

/** Satır yüksekliği kutuya yakındır; dokunma alanı üstten ve alttan tamamlanır. */
export const CHOICE_HIT_SLOP = { top: (TOUCH_TARGET - controlSize.xs) / 2, bottom: (TOUCH_TARGET - controlSize.xs) / 2 };

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { alignItems: "flex-start", gap: space[4], maxWidth: "100%" },
    press: { maxWidth: "100%", gap: space[4] },
    row: { flexDirection: "row", alignItems: "center", gap: space[8] },
    box: { flexShrink: 0, alignItems: "center", justifyContent: "center", borderWidth: stroke[1] },
    dashed: { borderStyle: "dashed" },
    disabled: { opacity: opacity.disabled },
    mark: { overflow: "hidden" },
    dot: { width: space[8], height: space[8], borderRadius: radius.full },
  }),
  ...textStyles({
    label: { flexShrink: 1, color: theme.color.textPrimary },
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
