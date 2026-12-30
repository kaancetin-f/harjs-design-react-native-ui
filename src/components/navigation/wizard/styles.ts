import { radius, space, stroke } from "../../../assets/tokens/primitives";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: {
      alignSelf: "stretch",
      overflow: "hidden",
      borderWidth: stroke[1],
      borderRadius: radius[12],
      borderColor: theme.color.borderSubtle,
      backgroundColor: theme.color.backgroundDefault,
    },
    // Drawer'da çerçeve yoktur; içerik kayar, başlık ve düğmeler yerinde kalır
    drawer: { flexGrow: 1, flexShrink: 1, borderWidth: 0, borderRadius: 0, backgroundColor: "transparent" },
    bar: { paddingVertical: space[16], gap: space[12], backgroundColor: theme.color.transparentNeutral8 },
    intro: { gap: space[4], paddingHorizontal: space[16] },
    introDrawer: { paddingEnd: space[56] },
    steps: { flexGrow: 0 },
    stepsContent: { gap: space[4], paddingHorizontal: space[16] },
    step: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[8],
      minHeight: space[40],
      paddingHorizontal: space[12],
      borderRadius: radius[8],
    },
    stepPressed: { backgroundColor: theme.color.transparentNeutral8 },
    indicator: { borderRadius: radius[8], backgroundColor: theme.color.backgroundDefault },
    header: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: space[12],
      padding: space[16],
      borderTopWidth: stroke[1],
      borderBottomWidth: stroke[1],
      borderColor: theme.color.borderSubtle,
    },
    progress: { flexDirection: "row", alignItems: "center", gap: space[8] },
    track: {
      width: space[80],
      height: space[6],
      overflow: "hidden",
      borderRadius: radius.full,
      backgroundColor: theme.color.transparentNeutral12,
    },
    fill: { height: "100%", borderRadius: radius.full, backgroundColor: theme.color.backgroundBrandDefault },
    scroll: { flexGrow: 1, flexShrink: 1 },
    content: { padding: space[16] },
    footer: {
      flexDirection: "row",
      justifyContent: "flex-end",
      gap: space[12],
      padding: space[16],
      borderTopWidth: stroke[1],
      borderColor: theme.color.borderSubtle,
    },
  }),
  ...textStyles({
    title: { ...type(theme, "subtitle-md"), color: theme.color.textPrimary },
    description: { ...type(theme, "body-md"), color: theme.color.textSecondary },
    stepTitle: { ...type(theme, "body-md", "strong"), color: theme.color.textPrimary },
    panelTitle: { ...type(theme, "body-lg", "strong"), flexShrink: 1, color: theme.color.textPrimary },
    count: { ...type(theme, "caption-lg"), color: theme.color.textSecondary },
    text: { ...type(theme, "body-md"), color: theme.color.textPrimary },
  }),
}));

export default useStyles;
