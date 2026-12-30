import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

/** Haftada bir günün en küçük genişliği; ekrana sığmayan günler yana kayar. */
export const DAY_WIDTH = size[88];
export const GUTTER = space[56];
export const DEFAULT_HEIGHT = size[576];

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { alignSelf: "stretch", gap: space[12] },
    nav: { flexDirection: "row", alignItems: "center", gap: space[4] },
    panel: {
      flex: 1,
      overflow: "hidden",
      borderWidth: stroke[1],
      borderRadius: radius[12],
      borderColor: theme.color.borderSubtle,
      backgroundColor: theme.color.backgroundDefault,
    },
    row: { flexDirection: "row" },
    fill: { flex: 1 },

    // Day, Week
    head: { flexDirection: "row", borderBottomWidth: stroke[1], borderColor: theme.color.borderSubtle },
    gutter: { width: GUTTER },
    headDay: { alignItems: "center", gap: space[4], paddingVertical: space[8] },
    date: {
      minWidth: space[28],
      height: space[28],
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
    today: { backgroundColor: theme.color.backgroundBrandDefault },
    hour: {
      position: "absolute",
      left: 0,
      right: 0,
      borderTopWidth: stroke[1],
      borderColor: theme.color.borderSubtle,
    },
    column: { borderLeftWidth: stroke[1], borderColor: theme.color.borderSubtle },
    event: {
      position: "absolute",
      overflow: "hidden",
      paddingVertical: space[2],
      paddingHorizontal: space[6],
      borderLeftWidth: stroke[3],
      borderRadius: radius[4],
    },
    pressed: { opacity: 0.8 },
    now: {
      position: "absolute",
      left: 0,
      right: 0,
      height: space[2],
      backgroundColor: theme.color.backgroundDangerDefault,
    },
    nowDot: {
      position: "absolute",
      left: -space[4],
      top: stroke[1] - space[4],
      width: space[8],
      height: space[8],
      borderRadius: radius.full,
      backgroundColor: theme.color.backgroundDangerDefault,
    },

    // Month
    month: { paddingHorizontal: space[4], paddingBottom: space[8] },
    monthDay: { flex: 1, alignItems: "center", gap: space[2], minHeight: space[44], paddingVertical: space[2] },
    selected: { backgroundColor: theme.color.transparentBrand12 },
    datePressed: { backgroundColor: theme.color.transparentNeutral8 },
    dots: { flexDirection: "row", gap: space[2], height: space[6] },
    dot: { width: space[6], height: space[6], borderRadius: radius.full },
    agenda: { flex: 1, borderTopWidth: stroke[1], borderColor: theme.color.borderSubtle },
    agendaContent: { gap: space[4], padding: space[12] },
    agendaItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[12],
      minHeight: space[48],
      paddingVertical: space[4],
      paddingHorizontal: space[8],
      borderRadius: radius[8],
    },
    agendaBar: { alignSelf: "stretch", width: space[4], borderRadius: radius.full },

    // Year
    year: { flexDirection: "row", flexWrap: "wrap", gap: space[12] },
    yearMonth: {
      flexBasis: size[150],
      flexGrow: 1,
      gap: space[8],
      padding: space[8],
      borderWidth: stroke[1],
      borderRadius: radius[8],
      borderColor: theme.color.borderSubtle,
      backgroundColor: theme.color.backgroundDefault,
    },
    yearMonthPressed: {
      borderColor: theme.color.borderDefault,
      backgroundColor: theme.color.backgroundNeutralWeaker,
    },
    yearDay: { flex: 1, height: space[20], alignItems: "center", justifyContent: "center" },
    yearDate: {
      width: space[20],
      height: space[20],
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
    hasEvents: { borderWidth: stroke[1], borderColor: theme.color.borderBrand },
  }),
  ...textStyles({
    title: { ...type(theme, "subtitle-md"), flex: 1, color: theme.color.textPrimary },
    dayName: { ...type(theme, "caption-md"), color: theme.color.textTertiary },
    dateText: { ...type(theme, "body-lg", "strong"), color: theme.color.textPrimary, fontVariant: ["tabular-nums"] },
    brand: { color: theme.color.textBrand },
    onDark: { color: theme.color.textOnDark },
    outside: { color: theme.color.textTertiary },
    clock: {
      ...type(theme, "caption-md"),
      position: "absolute",
      right: space[8],
      marginTop: -space[6],
      color: theme.color.textTertiary,
      fontVariant: ["tabular-nums"],
    },
    eventText: { ...type(theme, "caption-lg"), color: theme.color.textOnDark },
    weekday: {
      ...type(theme, "caption-lg"),
      flex: 1,
      paddingVertical: space[8],
      color: theme.color.textSecondary,
      textAlign: "center",
    },
    text: { ...type(theme, "body-md"), color: theme.color.textPrimary },
    secondary: { ...type(theme, "body-md"), color: theme.color.textSecondary },
    time: { ...type(theme, "caption-lg"), color: theme.color.textSecondary, fontVariant: ["tabular-nums"] },
    yearTitle: { ...type(theme, "body-md", "strong"), color: theme.color.textPrimary },
    yearText: { ...type(theme, "caption-md"), color: theme.color.textSecondary, textAlign: "center" },
    yearWeekday: { ...type(theme, "caption-md"), flex: 1, color: theme.color.textTertiary, textAlign: "center" },
  }),
}));

export default useStyles;
