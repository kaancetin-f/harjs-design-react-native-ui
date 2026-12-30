import { space, stroke } from "../../../../assets/tokens/primitives";
import { size } from "../../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../../libs/infrastructure/shared/TYPE";

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { gap: space[4], maxWidth: "100%" },
    card: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: space[12],
      paddingVertical: space[12],
      paddingHorizontal: space[16],
      borderWidth: stroke[1],
    },
    dashed: { borderStyle: "dashed" },
    standalone: { minWidth: size[160] },
    withIcon: { justifyContent: "center", paddingTop: space[20], paddingBottom: space[16] },
    content: { flex: 1, gap: space[4] },
    horizontal: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: space[12] },
    centered: { alignItems: "center", justifyContent: "center", gap: space[8] },
    control: { marginTop: space[2], borderWidth: stroke["1-5"] },
    corner: { position: "absolute", top: space[12], right: space[12], marginTop: 0 },
  }),
  ...textStyles({
    title: type(theme, "subtitle-md"),
    description: type(theme, "caption-lg"),
    center: { textAlign: "center" },
  }),
}));

export default useStyles;
