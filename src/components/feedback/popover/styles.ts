import { space, stroke } from "../../../assets/tokens/primitives";
import { size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { floating } from "../../../libs/infrastructure/shared/overlay/surface";
import { type } from "../../../libs/infrastructure/shared/TYPE";

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    panel: { ...floating(theme), width: size[280] },
    wide: { width: space[320] },
    title: { paddingTop: space[16], paddingHorizontal: space[16] },
    titleAboveContent: {
      paddingBottom: space[12],
      borderBottomWidth: stroke[1],
      borderBottomColor: theme.color.borderSubtle,
    },
    message: { paddingTop: space[4], paddingHorizontal: space[16], paddingBottom: space[16] },
    messageAlone: { paddingTop: space[16] },
    scroll: { flexGrow: 0, flexShrink: 1, maxHeight: size[200] },
    content: { paddingVertical: space[8], paddingHorizontal: space[16] },
    footer: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "flex-end",
      gap: space[8],
      paddingHorizontal: space[16],
      paddingBottom: space[16],
    },
    footerBelowContent: {
      paddingTop: space[12],
      borderTopWidth: stroke[1],
      borderTopColor: theme.color.borderSubtle,
    },
  }),
  ...textStyles({
    titleText: { ...type(theme, "body-md-strong"), color: theme.color.textPrimary },
    messageText: { ...type(theme, "body-md"), color: theme.color.textSecondary },
    contentText: { ...type(theme, "body-md"), color: theme.color.textPrimary },
  }),
}));

export default useStyles;
