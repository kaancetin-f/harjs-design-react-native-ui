import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

export const COLUMN_WIDTH = size[150];
export const CHECK_WIDTH = space[48];

export const JUSTIFY = { left: "flex-start", center: "center", right: "flex-end" } as const;

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: {
      alignSelf: "stretch",
      overflow: "hidden",
      borderWidth: stroke[1],
      borderRadius: radius[12],
      borderColor: theme.color.borderSubtle,
      backgroundColor: theme.color.backgroundDefault,
    },
    header: {
      gap: space[12],
      padding: space[16],
      borderBottomWidth: stroke[1],
      borderColor: theme.color.borderSubtle,
    },
    copy: { gap: space[4] },
    row: { flexDirection: "row" },
    line: { borderBottomWidth: stroke[1], borderColor: theme.color.borderSubtle },
    head: { backgroundColor: theme.color.backgroundSurface },
    striped: { backgroundColor: theme.color.transparentNeutral8 },
    selected: { backgroundColor: theme.color.transparentBrand8 },
    pressed: { backgroundColor: theme.color.transparentNeutral12 },
    headCell: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[8],
      minHeight: space[44],
      paddingHorizontal: space[12],
    },
    cell: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[8],
      minHeight: space[48],
      paddingVertical: space[8],
      paddingHorizontal: space[12],
    },
    check: { width: CHECK_WIDTH, alignItems: "center", justifyContent: "center" },
    divider: { borderLeftWidth: stroke[1], borderColor: theme.color.borderDefault },
    empty: { padding: space[24] },
    footer: { padding: space[12], borderTopWidth: stroke[1], borderColor: theme.color.borderSubtle },
  }),
  ...textStyles({
    title: { ...type(theme, "subtitle-md"), color: theme.color.textPrimary },
    description: { ...type(theme, "body-md"), color: theme.color.textSecondary },
    headText: { ...type(theme, "body-md", "strong"), flexShrink: 1, color: theme.color.textPrimary },
    text: { ...type(theme, "body-md"), flexShrink: 1, color: theme.color.textPrimary },
  }),
}));

export default useStyles;
