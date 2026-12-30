import { space } from "../../../assets/tokens/primitives";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

export const ILLUSTRATION_SIZE = { width: space[72], height: space[56] } as const;

const useStyles = createStyles((theme) => ({
  backdrop: theme.color.backgroundBrandWeakest,
  drawing: theme.color.iconBrand,
  ...viewStyles({
    root: { alignItems: "center", gap: space[8] },
    copy: { alignItems: "center", gap: space[4], maxWidth: "100%" },
  }),
  ...textStyles({
    title: { ...type(theme, "body-md-strong"), color: theme.color.textPrimary, textAlign: "center" },
    description: { ...type(theme, "body-lg"), color: theme.color.textSecondary, textAlign: "center" },
  }),
}));

export default useStyles;
