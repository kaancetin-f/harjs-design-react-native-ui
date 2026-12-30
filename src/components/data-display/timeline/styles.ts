import { space, stroke } from "../../../assets/tokens/primitives";
import { fontSize, letterSpacing, lineHeight } from "../../../assets/tokens/typography";
import type { Theme } from "../../../libs/core/application/contexts/theme";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import type { Tone } from "../../../libs/infrastructure/shared/TONES";
import type { TimelineSize } from "./IProps";

const text = (font: keyof typeof fontSize, line: keyof typeof lineHeight) => ({
  fontSize: fontSize[font],
  lineHeight: lineHeight[line],
  letterSpacing: fontSize[font] * letterSpacing["minus-1"],
});

type TimelineMetrics = Record<"indicator" | "dot" | "icon" | "gap", number> &
  Record<"title" | "description" | "mark", ReturnType<typeof text>>;

// İşaret ölçüleri md ve üstünde Avatar'ın sm / md / lg ölçüleriyle aynıdır
export const TIMELINE_SIZE: Record<TimelineSize, TimelineMetrics> = {
  sm: {
    indicator: space[20],
    dot: space[8],
    icon: space[12],
    gap: space[16],
    title: text(13, 20),
    description: text(12, 16),
    mark: text(10, 14),
  },
  md: {
    indicator: space[24],
    dot: space[10],
    icon: space[12],
    gap: space[24],
    title: text(14, 20),
    description: text(13, 20),
    mark: text(12, 16),
  },
  lg: {
    indicator: space[32],
    dot: space[12],
    icon: space[16],
    gap: space[28],
    title: text(16, 24),
    description: text(14, 20),
    mark: text(14, 20),
  },
  xl: {
    indicator: space[40],
    dot: space[16],
    icon: space[20],
    gap: space[32],
    title: text(18, 28),
    description: text(16, 24),
    mark: text(16, 24),
  },
};

/** Nötr işaret, Badge ve Chip'ten bir ton koyudur; yoksa zeminden ayrılmaz. */
export const neutralTone = (tone: Tone, { color }: Theme): Tone => ({
  ...tone,
  weak: color.backgroundNeutralWeaker,
  soft: color.borderDefault,
  line: color.borderStrong,
});

export const CONNECTOR = { solid: stroke[1], dashed: stroke[1], dotted: stroke[2] } as const;

const useStyles = createStyles((theme) => ({
  connector: theme.color.borderDefault,
  ...viewStyles({
    item: { flexDirection: "row" },
    itemReversed: { flexDirection: "row-reverse" },
    half: { flex: 1 },
    opposite: { flexShrink: 0, maxWidth: "40%" },
    axis: { alignItems: "center" },
    indicator: { alignItems: "center", justifyContent: "center", borderWidth: stroke[1] },
    line: { flexGrow: 1 },
    content: { flex: 1, gap: space[4] },
  }),
  ...textStyles({
    title: { ...theme.font("interface", "medium"), color: theme.color.textPrimary },
    body: { ...theme.font("interface", "default"), color: theme.color.textPrimary },
    secondary: { ...theme.font("interface", "default"), color: theme.color.textSecondary },
    mark: { ...theme.font("interface", "medium"), fontVariant: ["tabular-nums"] },
  }),
}));

export default useStyles;
