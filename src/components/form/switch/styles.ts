import { opacity, space, stroke } from "../../../assets/tokens/primitives";
import { controlSize, TOUCH_TARGET } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { SwitchSize } from "./IProps";

type SwitchMetrics = {
  width: number;
  height: number;
  thumb: number;
  text: "caption-lg" | "body-md" | "body-lg";
  hint: "caption-lg" | "body-md";
};

export const SWITCH_SIZE: Record<SwitchSize, SwitchMetrics> = {
  xs: { width: space[28], height: space[16], thumb: space[12], text: "caption-lg", hint: "caption-lg" },
  sm: { width: space[36], height: space[20], thumb: space[16], text: "body-md", hint: "body-md" },
  md: { width: space[44], height: space[24], thumb: space[20], text: "body-lg", hint: "body-md" },
};

/** İkon, başparmağın bu oranı kadardır. */
export const ICON_RATIO = 0.625;
export const HIT_SLOP = { top: (TOUCH_TARGET - controlSize.xs) / 2, bottom: (TOUCH_TARGET - controlSize.xs) / 2 };

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { alignItems: "flex-start", gap: space[4], maxWidth: "100%" },
    press: { maxWidth: "100%", gap: space[4] },
    row: { flexDirection: "row", alignItems: "center", gap: space[8] },
    track: { flexShrink: 0, justifyContent: "center", overflow: "hidden" },
    line: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, borderWidth: stroke[1] },
    handle: { position: "absolute", backgroundColor: theme.color.backgroundControlIndicator },
    icon: { position: "absolute", alignItems: "center", justifyContent: "center" },
    disabled: { opacity: opacity.disabled },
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
