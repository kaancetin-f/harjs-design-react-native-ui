import { cubicBezier } from "react-native-reanimated";
import type { CSSTransitionProperties } from "react-native-reanimated";
import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { duration, ease } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

export const progressTransition: CSSTransitionProperties = {
  transitionProperty: ["width"],
  transitionDuration: duration[260],
  transitionTimingFunction: cubicBezier(...ease.emphasized),
};

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { alignSelf: "stretch", gap: space[24] },
    card: {
      padding: space[20],
      borderWidth: stroke[1],
      borderRadius: radius[16],
      borderColor: theme.color.borderSubtle,
      backgroundColor: theme.color.backgroundDefault,
    },
    row: { flexDirection: "row", alignItems: "flex-start" },
    item: { flex: 1, alignItems: "center" },
    trigger: { alignItems: "center", gap: space[12], paddingHorizontal: space[4] },
    itemVertical: { flexDirection: "row" },
    triggerVertical: { flex: 1, flexDirection: "row", gap: space[12], minHeight: space[64], paddingBottom: space[12] },
    disabled: { opacity: 0.5 },
    marker: {
      width: space[40],
      height: space[40],
      alignItems: "center",
      justifyContent: "center",
      borderWidth: stroke[2],
      borderRadius: radius.full,
      backgroundColor: theme.color.backgroundDefault,
    },
    // Etkin adım: dış halka, zemin boşluğu ve dolu merkez
    center: {
      width: space[28],
      height: space[28],
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
    dot: { width: space[8], height: space[8], borderRadius: radius.full },
    line: {
      position: "absolute",
      top: space[20] - stroke[1],
      left: "50%",
      width: "100%",
      height: stroke[2],
      paddingHorizontal: space[20],
    },
    lineVertical: {
      position: "absolute",
      top: space[40],
      bottom: 0,
      left: space[20] - stroke[1],
      width: stroke[2],
    },
    fill: { flex: 1, borderRadius: radius.full },
    copyVertical: { flex: 1, gap: space[2], paddingTop: space[10] },
    header: { flexDirection: "row", alignItems: "center", gap: space[16] },
    headerCopy: { flex: 1, gap: space[2] },
    circle: {
      width: space[44],
      height: space[44],
      alignItems: "center",
      justifyContent: "center",
      borderWidth: stroke[2],
      borderRadius: radius.full,
    },
    track: {
      height: space[4],
      overflow: "hidden",
      borderRadius: radius.full,
      backgroundColor: theme.color.backgroundBrandWeakest,
    },
    bar: { height: "100%", borderRadius: radius.full },
    buttons: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: space[12],
      paddingTop: space[16],
      borderTopWidth: stroke[1],
      borderColor: theme.color.borderSubtle,
    },
  }),
  ...textStyles({
    title: { ...type(theme, "body-md", "strong"), color: theme.color.textPrimary },
    centered: { textAlign: "center" },
    pendingTitle: { color: theme.color.textSecondary },
    description: { ...type(theme, "body-md"), color: theme.color.textSecondary },
    pendingDescription: { color: theme.color.textTertiary },
    headerTitle: { ...type(theme, "subtitle-md"), color: theme.color.textPrimary },
    content: { ...type(theme, "body-md"), color: theme.color.textPrimary },
  }),
}));

export default useStyles;
