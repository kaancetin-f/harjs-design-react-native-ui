import { palette, space } from "../../../assets/tokens/primitives";
import type { Theme } from "../../../libs/core/application/contexts/theme";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { Color, PaletteHue } from "../../../libs/infrastructure/types";

type DividerColor = { line: string; label: string };

const paletteColor = (hue: PaletteHue | "red" | "primary", { pick }: Theme): DividerColor => ({
  line: pick(palette[`${hue}-300`], palette[`${hue}-700`]),
  label: pick(palette[`${hue}-700`], palette[`${hue}-300`]),
});

const createColors = (theme: Theme): Record<Color, DividerColor> => ({
  gray: { line: theme.color.borderSubtle, label: theme.color.textSecondary },
  white: { line: theme.color.textInverse, label: theme.color.textInverse },
  primary: { ...paletteColor("primary", theme), label: theme.color.textBrand },
  red: { ...paletteColor("red", theme), label: theme.color.textDanger },
  blue: paletteColor("blue", theme),
  purple: paletteColor("purple", theme),
  pink: paletteColor("pink", theme),
  orange: paletteColor("orange", theme),
  yellow: paletteColor("yellow", theme),
  green: paletteColor("green", theme),
  teal: paletteColor("teal", theme),
  cyan: paletteColor("cyan", theme),
});

const useStyles = createStyles((theme) => ({
  colors: createColors(theme),
  ...viewStyles({
    horizontal: { flexDirection: "row", alignItems: "center", alignSelf: "stretch", marginVertical: space[24] },
    vertical: { alignItems: "center", alignSelf: "stretch", minHeight: space[48], marginHorizontal: space[16] },
    line: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
    // Etiket başta ya da sondayken o yandaki çizgi kısa kalır
    edge: { flexGrow: 0, flexShrink: 0, flexBasis: space[32] },
  }),
  ...textStyles({
    label: type(theme, "caption-lg-strong"),
    labelHorizontal: { marginHorizontal: space[12] },
    labelVertical: { marginVertical: space[12] },
  }),
}));

export default useStyles;
