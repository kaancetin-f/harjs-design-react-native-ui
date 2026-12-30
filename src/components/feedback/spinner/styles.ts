import { space, stroke } from "../../../assets/tokens/primitives";
import { duration } from "../../../assets/tokens/scale";
import createStyles, { viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import type { Sizes, Status } from "../../../libs/infrastructure/types";

/** Figma Spinner: Sm 16 / Md 20 / Lg 24; diğerleri aynı oranla devam eder. */
export const SPINNER_SIZE: Record<Sizes, { size: number; strokeWidth: number }> = {
  xs: { size: space[12], strokeWidth: stroke["1-5"] },
  sm: { size: space[16], strokeWidth: stroke[2] },
  md: { size: space[20], strokeWidth: stroke[2] },
  lg: { size: space[24], strokeWidth: stroke[2] },
  xl: { size: space[32], strokeWidth: stroke[3] },
  "2xl": { size: space[40], strokeWidth: stroke[3] },
};

export const spin = {
  animationName: { to: { transform: [{ rotate: "360deg" }] } },
  animationDuration: duration[650],
  animationIterationCount: "infinite",
  animationTimingFunction: "linear",
} as const;

const useStyles = createStyles((theme) => ({
  status: {
    primary: theme.color.iconBrand,
    secondary: theme.color.iconSecondary,
    success: theme.color.iconSuccess,
    danger: theme.color.iconDanger,
    warning: theme.color.iconWarning,
    information: theme.color.iconInfo,
  } satisfies Record<Status, string>,
  ...viewStyles({
    root: { flexShrink: 0, alignSelf: "flex-start", alignItems: "center", justifyContent: "center" },
  }),
}));

export default useStyles;
