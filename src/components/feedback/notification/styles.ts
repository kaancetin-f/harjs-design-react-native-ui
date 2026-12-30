import { shadow } from "../../../assets/tokens/effects";
import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { iconSize, size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

export const WIDTH = size[360];
/** Yığında her bildirim bir öncekinin bu kadar ilerisindedir. */
export const STEP = space[10];

export const ENTER_FROM = { top: { opacity: 0, y: -space[16] }, bottom: { opacity: 0, y: space[20] } };

const useStyles = createStyles((theme) => {
  const { color } = theme;

  return {
    icon: {
      information: color.iconInfo,
      success: color.iconSuccess,
      warning: color.iconWarning,
      error: color.iconDanger,
    },
    ...viewStyles({
      root: { position: "absolute", left: 0, right: 0 },
      list: { gap: space[12] },
      stacked: { position: "absolute", left: 0, right: 0 },
      item: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: space[12],
        paddingVertical: space[16],
        paddingLeft: space[16],
        paddingRight: space[12],
        borderWidth: stroke[1],
        borderColor: color.borderSubtle,
        borderRadius: radius[8],
        backgroundColor: color.backgroundFloating,
        boxShadow: shadow.subtle,
        overflow: "hidden",
      },
      status: { width: iconSize.lg, height: iconSize.lg, alignItems: "center", justifyContent: "center" },
      content: { flex: 1, gap: space[4] },
      close: { marginVertical: -space[4] },
      track: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: stroke[3],
        backgroundColor: color.backgroundNeutralWeaker,
      },
      fill: { height: "100%", transformOrigin: "left", backgroundColor: color.borderSubtle },
    }),
    ...textStyles({
      title: { ...type(theme, "body-md-strong"), color: color.textPrimary },
      message: { ...type(theme, "body-md"), color: color.textSecondary },
    }),
  };
});

export default useStyles;
