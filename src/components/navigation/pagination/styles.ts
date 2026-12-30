import { space } from "../../../assets/tokens/primitives";
import { size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

/** Bu genişlikten sonra sayfa numaraları görünür; altında yalnız "3 / 12" yazar. */
export const WIDE = size[576];

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      alignSelf: "stretch",
      justifyContent: "space-between",
      gap: space[8],
    },
    group: { flexDirection: "row", alignItems: "center", gap: space[8] },
    loading: { opacity: 0.5 },
    jump: { width: space[64] },
    page: { minWidth: space[36], paddingHorizontal: space[6] },
  }),
  ...textStyles({
    text: { ...type(theme, "body-md"), color: theme.color.textSecondary, fontVariant: ["tabular-nums"] },
    status: { ...type(theme, "body-md", "strong"), color: theme.color.textPrimary, fontVariant: ["tabular-nums"] },
  }),
}));

export default useStyles;
