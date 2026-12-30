import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { size } from "../../../assets/tokens/scale";
import type { Theme } from "../../../libs/core/application/contexts/theme";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { FileState } from "./helpers";

export const PREVIEW_HEIGHT = size[200];

type StateColors = { surface: string; border: string; thumb: string; icon: string };

const stateColors = ({ color }: Theme): Record<FileState, StateColors> => ({
  ready: {
    surface: color.backgroundDefault,
    border: color.borderDefault,
    thumb: color.transparentNeutral12,
    icon: color.iconSecondary,
  },
  uploading: {
    surface: color.backgroundBrandWeakest,
    border: color.borderDefault,
    thumb: color.transparentBrand12,
    icon: color.iconBrand,
  },
  success: {
    surface: color.backgroundSuccessWeakest,
    border: color.borderDefault,
    thumb: color.backgroundSuccessWeaker,
    icon: color.iconSuccess,
  },
  error: {
    surface: color.backgroundDangerWeakest,
    border: color.borderDanger,
    thumb: color.backgroundDangerWeaker,
    icon: color.iconDanger,
  },
});

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { gap: space[16], alignSelf: "stretch" },
    disabled: { opacity: 0.5 },
    list: { gap: space[8] },
    row: { flexDirection: "row", flexWrap: "wrap" },
    item: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[12],
      paddingVertical: space[12],
      paddingHorizontal: space[16],
      borderWidth: stroke[1],
      borderRadius: radius[8],
    },
    itemWide: { flexGrow: 1, flexBasis: size[256] },
    // Izgarada iki sütun: ikon ve düğmeler üstte, metin altta
    tile: {
      flexGrow: 1,
      flexBasis: "45%",
      flexDirection: "column",
      alignItems: "stretch",
      gap: space[12],
      padding: space[12],
    },
    tileTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    thumb: {
      width: space[40],
      height: space[40],
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      borderRadius: radius[8],
    },
    body: { flex: 1, minWidth: 0, gap: space[4] },
    tileBody: { flex: 0, alignSelf: "stretch" },
    error: { flexDirection: "row", alignItems: "center", gap: space[4] },
    progress: { gap: space[4] },
    buttons: { flexDirection: "row", gap: space[2] },
    dropzone: {
      minHeight: size[192],
      alignItems: "center",
      justifyContent: "center",
      gap: space[12],
      padding: space[32],
      borderWidth: stroke[1],
      borderStyle: "dashed",
      borderRadius: radius[12],
      borderColor: theme.color.borderDefault,
      backgroundColor: theme.color.backgroundDefault,
    },
    dropzonePressed: { borderColor: theme.color.borderStrong, backgroundColor: theme.color.backgroundNeutralWeakest },
    dropzoneInvalid: { borderColor: theme.color.borderDanger },
    dropzoneCopy: { alignItems: "center", gap: space[4] },
    gallery: {
      gap: space[12],
      padding: space[12],
      borderWidth: stroke[1],
      borderRadius: radius[12],
      borderColor: theme.color.borderDefault,
      backgroundColor: theme.color.backgroundDefault,
    },
    preview: {
      overflow: "hidden",
      borderRadius: radius[8],
      backgroundColor: theme.color.backgroundNeutralWeakest,
    },
    fallback: { height: PREVIEW_HEIGHT, alignItems: "center", justifyContent: "center", gap: space[8] },
    previewButtons: {
      position: "absolute",
      top: space[8],
      right: space[8],
      padding: space[2],
      borderRadius: radius[8],
      backgroundColor: theme.color.backgroundFloating,
    },
    info: {
      gap: space[4],
      padding: space[12],
      borderTopWidth: stroke[1],
      borderColor: theme.color.borderSubtle,
      backgroundColor: theme.color.backgroundFloating,
    },
    strip: { gap: space[8] },
    stripItem: {
      width: space[56],
      height: space[56],
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      borderWidth: stroke[2],
      borderRadius: radius[8],
      borderColor: "transparent",
    },
    stripSelected: { borderColor: theme.color.borderBrand },
    add: { borderWidth: stroke[1], borderStyle: "dashed", borderColor: theme.color.borderDefault },
  }),
  ...textStyles({
    name: { ...type(theme, "body-md", "strong"), color: theme.color.textPrimary },
    meta: { ...type(theme, "caption-lg"), color: theme.color.textSecondary },
    danger: { ...type(theme, "caption-lg"), flexShrink: 1, color: theme.color.textDanger },
    success: { color: theme.color.textSuccess },
    choose: { ...type(theme, "body-md", "strong"), color: theme.color.textBrand },
    center: { textAlign: "center" },
  }),
  state: stateColors(theme),
}));

export default useStyles;
