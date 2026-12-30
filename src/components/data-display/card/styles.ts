import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

export const CARD_IMAGE = { top: size[168], overlay: size[256], side: size[144] } as const;

const useStyles = createStyles((theme) => ({
  overlay: `linear-gradient(to top, ${theme.color.transparentOverlay}, transparent)`,
  onDark: theme.color.textOnDark,
  borderSubtle: theme.color.borderSubtle,
  surface: theme.color.backgroundDefault,
  statusColor: {
    primary: theme.color.iconBrand,
    success: theme.color.iconSuccess,
    warning: theme.color.iconWarning,
    danger: theme.color.iconDanger,
  },
  ...viewStyles({
    root: { overflow: "hidden", borderWidth: stroke[1], borderRadius: radius[12] },
    dashed: { borderStyle: "dashed" },
    overlayRoot: { justifyContent: "flex-end" },
    sideRoot: { flexDirection: "row" },
    sideEndRoot: { flexDirection: "row-reverse" },
    body: { flexGrow: 1, flexShrink: 1 },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: space[12],
      paddingTop: space[20],
      paddingHorizontal: space[20],
    },
    actions: { flexDirection: "row", alignItems: "center", gap: space[8] },
    content: { flexGrow: 1, padding: space[20] },
    afterTitle: { paddingTop: space[16] },
    statusBar: { position: "absolute", top: 0, bottom: 0, left: 0, width: stroke[3] },
    withStatus: { paddingLeft: space[20] + stroke[3] },
    image: { overflow: "hidden", backgroundColor: theme.color.backgroundSubtle },
    fill: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  }),
  ...textStyles({
    title: { ...type(theme, "body-md-strong"), flexShrink: 1, color: theme.color.textPrimary },
    text: { ...type(theme, "body-md"), color: theme.color.textSecondary },
  }),
}));

export default useStyles;
