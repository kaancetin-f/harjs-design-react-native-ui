import { radius, space } from "../../../assets/tokens/primitives";
import { size } from "../../../assets/tokens/scale";
import { fontSize, lineHeight } from "../../../assets/tokens/typography";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";

export const PIE = { size: size[200], ring: space[8], inner: space[4] } as const;

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { gap: space[16] },
    body: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: space[32], rowGap: space[16] },
    arc: { position: "absolute" },
    inner: {
      position: "absolute",
      top: PIE.ring,
      right: PIE.ring,
      bottom: PIE.ring,
      left: PIE.ring,
      borderWidth: PIE.inner,
      borderColor: theme.color.borderSubtle,
      borderRadius: radius.full,
    },
    legend: { flexGrow: 1, gap: space[8] },
    item: { flexDirection: "row", alignItems: "center", gap: space[8] },
    badge: { flexDirection: "row", minWidth: space[28], borderRadius: radius[4], overflow: "hidden" },
    sign: { width: space[12], alignItems: "center", backgroundColor: theme.color.transparentNeutral12 },
  }),
  ...textStyles({
    title: {
      ...theme.font("interface", "stronger"),
      fontSize: fontSize[20],
      lineHeight: lineHeight[28],
      color: theme.color.textSecondary,
    },
    percent: { ...theme.font("interface", "stronger"), fontSize: fontSize[12], lineHeight: lineHeight[16] },
    signText: { ...theme.font("interface", "stronger"), fontSize: fontSize[10], lineHeight: lineHeight[16] },
    label: {
      ...theme.font("interface", "default"),
      fontSize: fontSize[12],
      lineHeight: lineHeight[16],
      color: theme.color.textPrimary,
    },
  }),
}));

export default useStyles;
