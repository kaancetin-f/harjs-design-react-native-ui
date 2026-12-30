import { shadow } from "../../../assets/tokens/effects";
import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { controlSize } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: {
      flexDirection: "row",
      gap: space[2],
      height: controlSize.lg,
      padding: space[4],
      borderRadius: radius[12],
      backgroundColor: theme.color.backgroundNeutralWeaker,
    },
    small: { height: controlSize.md },
    // Çerçeve içe çizilir; seçeneklerin ölçüsünü değiştirmez
    line: {
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      borderWidth: stroke[1],
      borderColor: theme.color.borderSubtle,
      borderRadius: radius[12],
    },
    indicator: {
      borderRadius: radius[8],
      backgroundColor: theme.color.backgroundNeutralSelected,
      boxShadow: shadow.subtle,
    },
    option: {
      flexGrow: 1,
      flexShrink: 1,
      minWidth: 0,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: space[6],
      borderRadius: radius[8],
    },
    equal: { flexBasis: 0 },
    content: { flexDirection: "row", alignItems: "center", gap: space[4], maxWidth: "100%" },
    label: { flexShrink: 1, minWidth: 0, alignItems: "center" },
    sizer: { height: 0, opacity: 0, overflow: "hidden" },
    pressed: { backgroundColor: theme.color.transparentNeutral12 },
  }),
  ...textStyles({
    text: { ...type(theme, "body-md"), flexShrink: 1, color: theme.color.textSecondary },
    selected: { ...type(theme, "body-md", "strong"), color: theme.color.textPrimary },
    disabled: { color: theme.color.textDisabled },
  }),
}));

export default useStyles;
