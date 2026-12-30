import { createContext } from "react";
import { StatusBar } from "react-native";

/** Çentik, durum çubuğu ve hareket çubuğu payları. */
export type Insets = { top: number; right: number; bottom: number; left: number };

// React Native payların hepsini vermez; yalnız Android'de durum çubuğunun yüksekliği bilinir
export const DEFAULT_INSETS: Insets = { top: StatusBar.currentHeight ?? 0, right: 0, bottom: 0, left: 0 };

export const InsetsContext = createContext<Insets>(DEFAULT_INSETS);
