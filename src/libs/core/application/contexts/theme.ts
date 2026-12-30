import { Platform } from "react-native";
import type { TextStyle } from "react-native";
import { fontWeight } from "../../../../assets/tokens/primitives";
import { dark, light } from "../../../../assets/tokens/semantic";
import type { SemanticColors } from "../../../../assets/tokens/semantic";
import type { FontWeight } from "../../../infrastructure/types";

export type ThemeMode = "light" | "dark";
export type ThemePreference = ThemeMode | "system";

/**
 * Uygulamanın yüklediği font. Tek ad verilirse kalınlık `fontWeight` ile uygulanır. Her kalınlığı ayrı
 * dosya olan fontlarda (expo-font) kalınlık başına ad verilir.
 */
export type FontMap = string | Partial<Record<FontWeight, string>>;
export type FontConfig = { interface?: FontMap; code?: FontMap };

export type Theme = {
  mode: ThemeMode;
  /** Figma semantic renkleri: --color-text-primary -> color.textPrimary */
  color: SemanticColors;
  /** light-dark() karşılığı: temaya göre iki değerden birini seçer. */
  pick: <T>(lightValue: T, darkValue: T) => T;
  /** Font ailesi ve kalınlığını, uygulamanın yüklediği fontlara göre stile çevirir. */
  font: (family: keyof FontConfig, weight: FontWeight | keyof typeof fontWeight) => TextStyle;
};

const SYSTEM_CODE_FONT = Platform.select({ ios: "Menlo", default: "monospace" });

export const createTheme = (mode: ThemeMode, fonts?: FontConfig): Theme => ({
  mode,
  color: mode === "dark" ? dark : light,
  pick: (lightValue, darkValue) => (mode === "dark" ? darkValue : lightValue),
  font: (family, weight) => {
    const resolved = (weight in fontWeight ? fontWeight[weight as keyof typeof fontWeight] : weight) as FontWeight;
    const font = fonts?.[family];

    if (typeof font === "string") return { fontFamily: font, fontWeight: resolved };
    // Kalınlık dosyanın içinde olduğu için fontWeight yazılmaz; yazılırsa Android sahte kalın uygular.
    if (font?.[resolved]) return { fontFamily: font[resolved] };
    return { fontFamily: family === "code" ? SYSTEM_CODE_FONT : undefined, fontWeight: resolved };
  },
});
