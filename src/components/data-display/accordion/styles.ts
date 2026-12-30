import { cubicBezier } from "react-native-reanimated";
import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { duration, ease, iconSize } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

export const ICON = iconSize.sm;

export const motion = {
  transitionProperty: "transform",
  transitionDuration: duration[220],
  transitionTimingFunction: cubicBezier(...ease.standard),
} as const;

export const reveal = { ...motion, transitionProperty: "height" } as const;

const useStyles = createStyles((theme) => ({
  indicatorColor: { default: theme.color.iconPrimary, disabled: theme.color.iconDisabled },
  ...viewStyles({
    divided: { borderBottomWidth: stroke[1], borderBottomColor: theme.color.borderSubtle },
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[8],
      minHeight: space[48],
      paddingHorizontal: space[16],
    },
    pressed: { backgroundColor: theme.color.transparentNeutral12 },
    title: { flex: 1 },
    panel: { padding: space[16] },
    indicator: { flexShrink: 0, width: ICON, height: ICON, alignItems: "center", justifyContent: "center" },
    clip: { position: "absolute", top: 0, width: ICON, overflow: "hidden" },
    bar: { position: "absolute", width: space[12], height: stroke["1-5"], borderRadius: radius.full },
  }),
  ...textStyles({
    titleText: { ...type(theme, "body-md-strong"), color: theme.color.textPrimary },
    disabled: { color: theme.color.textDisabled },
    content: { ...type(theme, "body-md"), color: theme.color.textSecondary },
  }),
}));

export default useStyles;
