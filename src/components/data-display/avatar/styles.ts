import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { AvatarSize } from "./IProps";

type AvatarMetrics = Record<"box" | "icon" | "status" | "overlap", number>;

// Durum noktası Sm 8 / Md 10 / Lg 12; gruptaki avatarlar 6 / 8 / 10 üst üste biner
export const AVATAR_SIZE: Record<AvatarSize, AvatarMetrics> = {
  sm: { box: space[24], icon: iconSize.xs, status: space[8], overlap: space[6] },
  md: { box: space[32], icon: iconSize.sm, status: space[10], overlap: space[8] },
  lg: { box: space[40], icon: iconSize.md, status: space[12], overlap: space[10] },
};

const useStyles = createStyles((theme) => {
  const { color } = theme;

  return {
    colors: {
      gray: { text: color.textPrimary, icon: color.iconSecondary },
      primary: { text: color.textBrand, icon: color.iconBrand },
    },
    statusColor: {
      online: color.backgroundStatusOnline,
      away: color.backgroundStatusAway,
      busy: color.backgroundStatusBusy,
    },
    ...viewStyles({
      root: { alignItems: "center", justifyContent: "center", alignSelf: "flex-start", borderRadius: radius.full },
      gray: { backgroundColor: color.backgroundNeutralWeaker },
      primary: { backgroundColor: color.backgroundBrandWeakest },
      bordered: { borderWidth: stroke[1], borderColor: color.borderSubtle },
      status: {
        position: "absolute",
        borderWidth: stroke[2],
        borderColor: color.backgroundDefault,
        borderRadius: radius.full,
      },
      group: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start" },
    }),
    ...textStyles({
      sm: type(theme, "caption-md-strong"),
      md: type(theme, "caption-lg-strong"),
      lg: type(theme, "body-md-strong"),
    }),
  };
});

export default useStyles;
