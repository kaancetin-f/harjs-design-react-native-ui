import { StyleSheet } from "react-native";
import type { TextStyle, ViewStyle } from "react-native";
import useTheme from "../../core/application/hooks/useTheme";
import type { Theme } from "../../core/application/contexts/theme";

// StyleSheet.create'in çıkarılan tipi React Native'in iç dosyalarına gönderme yapar ve .d.ts üretilemez;
// bu iki yardımcı tipi ViewStyle ve TextStyle olarak adlandırır.
export const viewStyles = <K extends string>(styles: Record<K, ViewStyle>): Record<K, ViewStyle> =>
  StyleSheet.create(styles);
export const textStyles = <K extends string>(styles: Record<K, TextStyle>): Record<K, TextStyle> =>
  StyleSheet.create(styles);

/**
 * Temaya bağlı stil üretir. Dönen hook, aynı tema için stilleri bir kez hesaplar; bütün bileşen
 * örnekleri aynı nesneyi paylaşır.
 *
 * @example
 * const useStyles = createStyles((theme) => viewStyles({ root: { padding: space[12] } }));
 */
const createStyles = <T>(factory: (theme: Theme) => T): (() => T) => {
  const cache = new WeakMap<Theme, T>();

  return () => {
    const theme = useTheme();
    const cached = cache.get(theme);
    if (cached !== undefined) return cached;

    const styles = factory(theme);
    cache.set(theme, styles);
    return styles;
  };
};

export default createStyles;
