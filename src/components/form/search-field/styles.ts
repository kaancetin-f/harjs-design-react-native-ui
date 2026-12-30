import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import { fontSize, letterSpacing } from "../../../assets/tokens/typography";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import type { SearchFieldSize } from "./IProps";

export const SEARCH_SIZE: Record<SearchFieldSize, { height: number; px: number; icon: number }> = {
  sm: { height: space[44], px: space[12], icon: iconSize.sm },
  md: { height: space[52], px: space[16], icon: iconSize.md },
  lg: { height: space[60], px: space[20], icon: iconSize.lg },
};

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "stretch",
      gap: space[8],
      borderWidth: stroke[1],
      borderRadius: radius[12],
      borderColor: theme.color.borderDefault,
      backgroundColor: theme.color.backgroundDefault,
      outlineWidth: stroke[2],
      outlineOffset: stroke[1],
      outlineStyle: "solid",
      outlineColor: "transparent",
    },
    focused: { borderColor: theme.color.borderFocus, outlineColor: theme.color.borderFocus },
    disabled: { borderColor: theme.color.borderDisabled },
  }),
  ...textStyles({
    input: {
      flex: 1,
      minWidth: 0,
      padding: 0,
      color: theme.color.textPrimary,
      ...theme.font("interface", "default"),
      fontSize: fontSize[16],
      letterSpacing: fontSize[16] * letterSpacing["minus-1"],
      // Tarayıcının kendi odak çizgisi; halkayı çerçeve çizer
      outlineStyle: "solid",
      outlineWidth: 0,
    },
    disabledText: { color: theme.color.textDisabled },
  }),
}));

export default useStyles;
