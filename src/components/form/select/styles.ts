import { radius, space } from "../../../assets/tokens/primitives";
import { controlSize } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    chips: { flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: space[4] },
    search: { marginHorizontal: space[16], marginBottom: space[8] },
    list: { flexShrink: 1 },
    listContent: { paddingHorizontal: space[8], paddingBottom: space[8], gap: space[2] },
    option: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[12],
      minHeight: controlSize.lg,
      paddingHorizontal: space[12],
      paddingVertical: space[8],
      borderRadius: radius[8],
    },
    optionPressed: { backgroundColor: theme.color.transparentNeutral12 },
    optionSelected: { backgroundColor: theme.color.backgroundSurface },
    selectAll: { marginHorizontal: space[8], marginBottom: space[2] },
    footer: { paddingHorizontal: space[16], paddingVertical: space[12] },
    empty: { paddingVertical: space[32], paddingHorizontal: space[16] },
  }),
  ...textStyles({
    value: { flex: 1, color: theme.color.textPrimary, ...theme.font("interface", "default") },
    placeholder: { color: theme.color.textTertiary },
    disabledText: { color: theme.color.textDisabled },
    optionText: { ...type(theme, "body-lg"), flex: 1, color: theme.color.textPrimary },
    optionTextSelected: { ...theme.font("interface", "strong") },
    emptyText: { ...type(theme, "body-md"), textAlign: "center", color: theme.color.textSecondary },
  }),
}));

export default useStyles;
