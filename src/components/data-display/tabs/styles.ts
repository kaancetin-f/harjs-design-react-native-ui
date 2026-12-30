import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { shadow } from "../../../assets/tokens/effects";
import { size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

const useStyles = createStyles((theme) => {
  const { color } = theme;

  return {
    itemColor: {
      default: { text: color.textSecondary, icon: color.iconSecondary },
      active: { text: color.textBrand, icon: color.iconBrand },
      neutral: { text: color.textPrimary, icon: color.iconPrimary },
      disabled: { text: color.textDisabled, icon: color.iconDisabled },
    },
    ...viewStyles({
      vertical: { flexDirection: "row", gap: space[20] },
      list: { flexGrow: 0 },
      listVertical: { width: size[160], maxHeight: size[352] },
      row: { flexDirection: "row", minWidth: "100%" },
      spaced: { gap: space[4] },
      edge: { position: "absolute", backgroundColor: color.borderSubtle },
      edgeHorizontal: { left: 0, right: 0, bottom: 0, height: stroke[1] },
      edgeVertical: { top: 0, bottom: 0, right: 0, width: stroke[1] },

      item: { flexDirection: "row", alignItems: "center", height: space[40], overflow: "hidden" },
      tab: {
        flexDirection: "row",
        flexGrow: 1,
        flexShrink: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: space[8],
        height: "100%",
        paddingHorizontal: space[12],
      },
      tabVertical: { justifyContent: "flex-start" },
      closable: { paddingRight: space[4] },
      close: { marginRight: space[8] },
      pressed: { backgroundColor: color.transparentNeutral12 },

      underline: { borderTopLeftRadius: radius[4], borderTopRightRadius: radius[4] },
      underlineIndicator: { backgroundColor: color.backgroundBrandDefault, borderRadius: radius[4] },
      pill: { borderRadius: radius[8] },
      pillActive: { backgroundColor: color.backgroundSubtle },
      segmentedList: {
        padding: space[4],
        borderRadius: radius[12],
        borderWidth: stroke[1],
        borderColor: color.borderSubtle,
        backgroundColor: color.backgroundNeutralWeaker,
      },
      segmentedRow: { gap: space[2] },
      segmented: { height: space[36], borderRadius: radius[8] },
      segmentedIndicator: {
        backgroundColor: color.backgroundNeutralSelected,
        borderRadius: radius[8],
        boxShadow: shadow.subtle,
      },
      folder: {
        borderWidth: stroke[1],
        borderBottomWidth: 0,
        borderColor: "transparent",
        borderTopLeftRadius: radius[8],
        borderTopRightRadius: radius[8],
      },
      folderVertical: {
        borderWidth: stroke[1],
        borderRightWidth: 0,
        borderColor: "transparent",
        borderTopLeftRadius: radius[8],
        borderBottomLeftRadius: radius[8],
      },
      folderActive: { backgroundColor: color.backgroundDefault, borderColor: color.borderSubtle },
      folderActiveVertical: { borderLeftWidth: stroke[2], borderLeftColor: color.backgroundBrandDefault },

      content: { paddingTop: space[16] },
      contentVertical: { flex: 1 },
    }),
    ...textStyles({
      label: { ...type(theme, "body-md"), flexShrink: 1 },
      strong: theme.font("interface", "strong"),
      text: { ...type(theme, "body-md"), color: color.textSecondary },
    }),
  };
});

export default useStyles;
