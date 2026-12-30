import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { iconSize, size } from "../../../assets/tokens/scale";
import { fontSize, letterSpacing, lineHeight } from "../../../assets/tokens/typography";
import type { Theme } from "../../../libs/core/application/contexts/theme";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import type { Tone } from "../../../libs/infrastructure/shared/TONES";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { Color, Sizes, Variants } from "../../../libs/infrastructure/types";

const field = (
  height: keyof typeof space,
  px: keyof typeof space,
  py: keyof typeof space,
  font: keyof typeof fontSize,
  line: keyof typeof lineHeight,
  icon: keyof typeof iconSize,
) => ({
  height: space[height],
  px: space[px],
  py: space[py],
  text: { fontSize: fontSize[font], letterSpacing: fontSize[font] * letterSpacing["minus-1"] },
  lineHeight: lineHeight[line],
  icon: iconSize[icon],
});

export const FIELD_SIZE: Record<Sizes, ReturnType<typeof field>> = {
  xs: field(32, 8, 4, 12, 16, "sm"),
  sm: field(40, 12, 6, 14, 20, "sm"),
  md: field(52, 16, 8, 14, 20, "md"),
  lg: field(60, 16, 8, 16, 24, "md"),
  xl: field(68, 20, 8, 16, 24, "lg"),
  "2xl": field(72, 20, 8, 18, 26, "lg"),
};

/** Bir ekle birleşen kenarın köşeleri düz kalır. */
export const cornerStyle = (corner: number, joined: { left?: boolean; right?: boolean }) => ({
  borderTopLeftRadius: joined.left ? 0 : corner,
  borderBottomLeftRadius: joined.left ? 0 : corner,
  borderTopRightRadius: joined.right ? 0 : corner,
  borderBottomRightRadius: joined.right ? 0 : corner,
});

type FieldState = { focused: boolean; disabled: boolean; invalid: boolean };

/** Alanın zemin, çerçeve ve odak rengi. Hata varken odak halkası da Danger olur. */
export const fieldColors = (
  variant: Variants,
  color: Color,
  { focused, disabled, invalid }: FieldState,
  tone: Tone,
  theme: Theme,
) => {
  const soft = variant === "filled" || variant === "surface-borderless";
  const neutral = color === "primary" || color === "gray" || color === "white";
  const focus = invalid ? theme.color.borderDanger : neutral ? theme.color.borderFocus : tone.line;
  const rest = disabled
    ? theme.color.borderDisabled
    : invalid
      ? theme.color.borderDanger
      : soft || variant === "borderless"
        ? "transparent"
        : theme.color.borderDefault;

  return {
    background:
      variant === "borderless"
        ? "transparent"
        : soft
          ? theme.color.backgroundNeutralWeaker
          : theme.color.backgroundDefault,
    border: focused && !disabled ? focus : rest,
    ring: focused && !disabled ? focus : "transparent",
  };
};

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { gap: space[4], alignSelf: "stretch" },
    row: { flexDirection: "row", alignItems: "stretch" },
    frame: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: space[8],
      borderWidth: stroke[1],
      outlineWidth: stroke[2],
      outlineOffset: stroke[1],
      outlineStyle: "solid",
    },
    // Odaktaki alanın çerçevesi ortak kenarda ekin üstünde görünür
    raised: { zIndex: 1 },
    dashed: { borderStyle: "dashed" },
    content: { flex: 1, minWidth: 0, alignSelf: "stretch", justifyContent: "center" },
    floating: {
      position: "absolute",
      top: -lineHeight[16] / 2 - stroke[1],
      maxWidth: "90%",
      paddingHorizontal: space[4],
      zIndex: 1,
      backgroundColor: theme.color.backgroundDefault,
    },
    addon: {
      alignItems: "center",
      justifyContent: "center",
      borderWidth: stroke[1],
      borderColor: theme.color.borderDefault,
      backgroundColor: theme.color.backgroundSurface,
    },
    addonBare: { justifyContent: "center" },
    // Ek ile alan tek çizgiyi paylaşır
    addonBefore: { marginRight: -stroke[1] },
    addonAfter: { marginLeft: -stroke[1] },
    icon: { alignItems: "center", justifyContent: "center" },
    // Alanın içindeki temizle, göster/gizle ve aç düğmeleri
    action: {
      width: space[24],
      height: space[24],
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius[4],
    },
    actionPressed: { backgroundColor: theme.color.transparentNeutral12 },
    pins: { flexDirection: "row", justifyContent: "center", gap: space[10] },
    pin: {
      flex: 1,
      aspectRatio: 1,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: stroke[1],
      outlineWidth: stroke[2],
      outlineOffset: stroke[1],
      outlineStyle: "solid",
    },
    // Kutuların üstünü kaplayan görünmez alan: klavye, yapıştırma ve SMS kodu buradan gelir
    pinInput: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, opacity: 0 },
    tags: { flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: space[4] },
    tagEdit: {
      width: size[128],
      minHeight: space[32],
      outlineStyle: "solid",
      outlineWidth: 0,
      maxWidth: "100%",
      paddingHorizontal: space[12],
      borderWidth: stroke[1],
      borderRadius: radius.full,
      borderColor: theme.color.borderFocus,
      backgroundColor: theme.color.backgroundDefault,
    },
    faded: { opacity: 0.5 },
  }),
  ...textStyles({
    label: { ...type(theme, "body-md"), color: theme.color.textPrimary },
    required: { color: theme.color.textDanger },
    floatingText: { ...type(theme, "caption-lg"), color: theme.color.textSecondary },
    invalidText: { color: theme.color.textDanger },
    // Android metin alanına kendi iç boşluğunu ekler; web odak halkasını alanın çerçevesi çizer
    input: {
      flex: 1,
      minWidth: 0,
      padding: 0,
      color: theme.color.textPrimary,
      ...theme.font("interface", "default"),
      // Tarayıcının kendi odak çizgisi; halkayı çerçeve çizer
      outlineStyle: "solid",
      outlineWidth: 0,
    },
    multiline: { textAlignVertical: "top" },
    value: { color: theme.color.textPrimary, ...theme.font("interface", "default") },
    placeholder: { color: theme.color.textTertiary },
    disabledText: { color: theme.color.textDisabled },
    addonText: { color: theme.color.textSecondary, ...theme.font("interface", "default") },
    tagInput: { flexGrow: 1, minWidth: space[80] },
  }),
}));

export default useStyles;
