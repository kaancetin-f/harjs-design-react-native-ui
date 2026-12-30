import { space, stroke } from "../../../assets/tokens/primitives";
import { lineHeight } from "../../../assets/tokens/typography";
import { size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { floating } from "../../../libs/infrastructure/shared/overlay/surface";
import { type } from "../../../libs/infrastructure/shared/TYPE";

export const WIDTH = size[512];
/** Bundan dar ekranda düğmeler alt alta ve tam genişliktedir. */
export const PHONE_WIDTH = 480;

const useStyles = createStyles((theme) => {
  const { color } = theme;

  return {
    icon: {
      success: color.iconSuccess,
      save: color.iconSuccess,
      warning: color.iconWarning,
      information: color.iconInfo,
      error: color.iconDanger,
      delete: color.iconDanger,
    },
    ...viewStyles({
      frame: { flex: 1, alignItems: "center", justifyContent: "center" },
      panel: { ...floating(theme), width: "100%", maxWidth: WIDTH, maxHeight: "100%", overflow: "hidden" },
      entered: { opacity: 1, transform: [{ translateY: 0 }, { scale: 1 }] },
      exited: { opacity: 0, transform: [{ translateY: space[8] }, { scale: 0.98 }] },
      body: { flexDirection: "row", gap: space[16], padding: space[20] },
      mark: { height: lineHeight[24], justifyContent: "center" },
      content: { flex: 1, gap: space[4] },
      footer: {
        gap: space[8],
        paddingVertical: space[16],
        paddingHorizontal: space[20],
        borderTopWidth: stroke[1],
        borderTopColor: color.borderSubtle,
      },
      footerRow: { flexDirection: "row", justifyContent: "flex-end" },
    }),
    ...textStyles({
      title: { ...type(theme, "subtitle-md"), color: color.textPrimary },
      message: { ...type(theme, "body-md"), color: color.textSecondary },
    }),
  };
});

export default useStyles;
