import React, { createContext, useMemo } from "react";
import type { ReactNode } from "react";
import { useColorScheme } from "react-native";
import { createTheme } from "./theme";
import type { FontConfig, Theme, ThemePreference } from "./theme";

type HarProviderProps = {
  children: ReactNode;
  /** `system` cihazın temasını izler. */
  theme?: ThemePreference;
  /** Uygulamanın yüklediği fontlar; verilmezse sistem fontu kullanılır. */
  fonts?: FontConfig;
};

const HarContext = createContext<Theme>(createTheme("light"));

const HarProvider: React.FC<HarProviderProps> = ({ children, theme = "system", fonts }) => {
  // hooks
  const scheme = useColorScheme();

  // variables
  const mode = theme === "system" ? (scheme === "dark" ? "dark" : "light") : theme;
  // Satır içi yazılan `fonts` nesnesi her render'da yenilenir; stil önbelleği bozulmasın diye içeriğine bakılır.
  const fontKey = JSON.stringify(fonts);

  // hooks
  // eslint-disable-next-line react-hooks/exhaustive-deps -- fonts yerine içeriğini taşıyan fontKey izlenir
  const value = useMemo(() => createTheme(mode, fonts), [mode, fontKey]);

  return <HarContext.Provider value={value}>{children}</HarContext.Provider>;
};

HarProvider.displayName = "HarProvider";

export { HarContext, HarProvider };
export type { HarProviderProps };
