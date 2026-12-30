import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { controlSize, size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

export const TIME_ROW = controlSize.lg;

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    range: { flex: 1, flexDirection: "row", alignItems: "center", gap: space[8] },
    sheet: { flexShrink: 1 },
    scroll: { flexGrow: 0, flexShrink: 1 },
    scrollContent: { paddingHorizontal: space[16], gap: space[16] },
    shortcuts: { flexGrow: 0, marginHorizontal: -space[16] },
    shortcutsContent: { paddingHorizontal: space[16], gap: space[8] },
    header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: space[40] },
    arrows: { flexDirection: "row", gap: space[4] },
    titleButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[4],
      paddingHorizontal: space[8],
      minHeight: space[36],
      borderRadius: radius[8],
    },
    pressed: { backgroundColor: theme.color.transparentNeutral12 },
    // Altı haftalık ay da sığar; ay değişince panelin boyu oynamaz
    body: { height: space[24] + space[44] * 6 },
    week: { flexDirection: "row" },
    day: { flex: 1, height: space[44], alignItems: "center", justifyContent: "center" },
    link: {
      position: "absolute",
      top: space[4],
      bottom: space[4],
      backgroundColor: theme.color.backgroundBrandWeakest,
    },
    surface: {
      width: space[36],
      height: space[36],
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
    selected: { backgroundColor: theme.color.backgroundBrandDefault },
    mark: {
      position: "absolute",
      bottom: space[4],
      width: space[8],
      height: stroke[2],
      backgroundColor: theme.color.backgroundBrandDefault,
    },
    markSelected: { backgroundColor: theme.color.textOnDark },
    years: { flexDirection: "row", flexWrap: "wrap" },
    year: { width: "33.33%", height: space[72], alignItems: "center", justifyContent: "center" },
    yearSurface: { paddingHorizontal: space[16], paddingVertical: space[8], borderRadius: radius.full },
    clock: { flexDirection: "row", gap: space[8], height: size[288] },
    column: { flex: 1, gap: space[4] },
    time: { height: TIME_ROW, alignItems: "center", justifyContent: "center", borderRadius: radius[8] },
    footer: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: space[16] },
  }),
  ...textStyles({
    value: { color: theme.color.textPrimary, ...theme.font("interface", "default"), flexShrink: 1 },
    grow: { flex: 1 },
    placeholder: { color: theme.color.textTertiary },
    disabledText: { color: theme.color.textDisabled },
    title: { ...type(theme, "body-md", "strong"), color: theme.color.textPrimary },
    weekday: {
      ...type(theme, "caption-lg", "strong"),
      flex: 1,
      height: space[24],
      textAlign: "center",
      color: theme.color.textSecondary,
    },
    dayText: { ...type(theme, "body-md", "strong"), color: theme.color.textPrimary, fontVariant: ["tabular-nums"] },
    brand: { color: theme.color.textBrand },
    onDark: { color: theme.color.textOnDark },
    columnTitle: { ...type(theme, "caption-lg", "strong"), textAlign: "center", color: theme.color.textSecondary },
  }),
}));

export default useStyles;
