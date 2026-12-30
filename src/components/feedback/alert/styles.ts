import { palette, radius, space, stroke } from "../../../assets/tokens/primitives";
import { lineHeight } from "../../../assets/tokens/typography";
import type { Theme } from "../../../libs/core/application/contexts/theme";
import COLOR from "../../../libs/infrastructure/shared/COLOR";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

const createTones = ({ color }: Theme) => ({
  information: {
    icon: color.iconInfo,
    weak: color.backgroundInfoWeakest,
    border: color.borderInfoWeakest,
    solid: palette["blue-600"],
  },
  success: {
    icon: color.iconSuccess,
    weak: color.backgroundSuccessWeakest,
    border: color.borderSuccessWeakest,
    solid: palette["green-600"],
  },
  warning: {
    icon: color.iconWarning,
    weak: color.backgroundWarningWeakest,
    border: color.borderWarningWeakest,
    solid: palette["orange-600"],
  },
  danger: {
    icon: color.iconDanger,
    weak: color.backgroundDangerWeakest,
    border: color.borderDangerWeakest,
    solid: color.backgroundDangerDefault,
  },
});

export const BAR = { "2": stroke[2], "3": stroke[3], "4": stroke[4] } as const;

const useStyles = createStyles((theme) => ({
  tones: createTones(theme),
  neutral: { surface: theme.color.backgroundAlertNeutral, border: theme.color.borderSubtle },
  primary: theme.color.textPrimary,
  afterHeading: theme.color.textSecondary,
  onDark: theme.color.textOnDark,
  tag: theme.color.transparentNeutral12,
  tagOnDark: COLOR.Alpha(theme.color.textOnDark, 20),
  ...viewStyles({
    root: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: space[12],
      minHeight: space[48],
      paddingVertical: space[12],
      paddingHorizontal: space[16],
      overflow: "hidden",
      borderWidth: stroke[1],
    },
    dashed: { borderStyle: "dashed" },
    flush: { paddingHorizontal: 0 },
    icon: { height: lineHeight[20], justifyContent: "center" },
    body: { flex: 1, gap: space[2] },
    list: { gap: space[8] },
    group: { paddingLeft: space[12], borderLeftWidth: stroke[1], borderLeftColor: theme.color.borderSubtle },
    message: { flexDirection: "row", gap: space[8], paddingLeft: space[4] },
    bullet: {
      width: space[4],
      height: space[4],
      marginTop: lineHeight[20] / 2 - space[2],
      borderRadius: radius.full,
    },
    bar: { position: "absolute" },
    barStart: { top: 0, bottom: 0, left: 0 },
    barEnd: { top: 0, bottom: 0, right: 0 },
    barTop: { left: 0, right: 0, top: 0 },
    barBottom: { left: 0, right: 0, bottom: 0 },
  }),
  ...textStyles({
    heading: { ...type(theme, "body-md-strong"), color: theme.color.textPrimary },
    text: type(theme, "body-md"),
    emphasis: theme.font("interface", "strong"),
    messageText: { flex: 1 },
  }),
}));

export default useStyles;
