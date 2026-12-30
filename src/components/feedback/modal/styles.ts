import { cubicBezier } from "react-native-reanimated";
import { space, stroke } from "../../../assets/tokens/primitives";
import { duration, ease, size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { floating } from "../../../libs/infrastructure/shared/overlay/surface";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { ModalSize } from "./IProps";

export const MODAL_WIDTH: Record<Exclude<ModalSize, "full">, number> = {
  xs: space[320],
  sm: size[384],
  md: size[512],
  lg: size[640],
  xl: size[896],
  "2xl": size[1200],
};

/** Bundan dar ekranlar telefon sayılır. */
export const TABLET_WIDTH = 768;

export const motion = {
  transitionProperty: ["transform", "opacity"] as ("transform" | "opacity")[],
  transitionDuration: [duration[260], duration[200]],
  transitionTimingFunction: [cubicBezier(...ease.emphasized), "ease" as const],
};

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    frame: { flex: 1, alignItems: "center", justifyContent: "center" },
    panel: { ...floating(theme), maxWidth: "100%", maxHeight: "100%", overflow: "hidden" },
    full: { width: "100%", height: "100%" },
    entered: { opacity: 1, transform: [{ translateY: 0 }, { scale: 1 }] },
    exited: { opacity: 0, transform: [{ translateY: space[8] }, { scale: 0.98 }] },
    header: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: space[12],
      paddingTop: space[20],
      paddingHorizontal: space[20],
    },
    heading: { flex: 1, gap: space[4] },
    // Başlık yoksa kapatma düğmesi içeriğin üstünde, köşede durur
    bare: { position: "absolute", top: space[12], right: space[12], zIndex: 1 },
    scroll: { flexGrow: 0, flexShrink: 1 },
    content: { paddingTop: space[16], paddingHorizontal: space[20], paddingBottom: space[20] },
    free: { flexShrink: 1 },
    grow: { flexGrow: 1 },
    footer: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "flex-end",
      gap: space[8],
      paddingVertical: space[16],
      paddingHorizontal: space[20],
      borderTopWidth: stroke[1],
      borderTopColor: theme.color.borderSubtle,
    },
  }),
  ...textStyles({
    title: { ...type(theme, "subtitle-md"), color: theme.color.textPrimary },
    description: { ...type(theme, "body-md"), color: theme.color.textSecondary },
    text: { ...type(theme, "body-md"), color: theme.color.textPrimary },
  }),
}));

export default useStyles;
