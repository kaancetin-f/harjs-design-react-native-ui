import { space } from "../../../assets/tokens/primitives";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

export const ILLUSTRATION_SIZE = { width: space[72], height: space[56] } as const;

const useStyles = createStyles((theme) => ({
  drawing: theme.color.iconBrand,
  ...viewStyles({
    root: { alignItems: "center", gap: space[8] },
    // Çizimin arkasındaki 60×48 yuvarlak zemin
    backdrop: {
      position: "absolute",
      top: space[2],
      right: space[6],
      bottom: space[6],
      left: space[6],
      borderRadius: space[24],
      backgroundColor: theme.color.backgroundBrandWeakest,
    },
    copy: { alignItems: "center", gap: space[4], maxWidth: "100%" },
  }),
  ...textStyles({
    title: { ...type(theme, "body-md-strong"), color: theme.color.textPrimary, textAlign: "center" },
    description: { ...type(theme, "body-lg"), color: theme.color.textSecondary, textAlign: "center" },
  }),
}));

export default useStyles;
