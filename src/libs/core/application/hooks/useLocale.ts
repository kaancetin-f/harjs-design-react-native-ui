import { useTranslation } from "@harjs/translation";

/** Bileşen metinleri. "en-US" gibi bölgeli değerler dile indirilir; tanınmayan dil Türkçe'ye düşer. */
const useLocale = <T extends object>(locale: Intl.LocalesArgument | undefined, tr: T, en: T) => {
  const language = String(locale ?? "tr").toLowerCase().startsWith("en") ? "en" : "tr";
  return useTranslation<T>(language, { tr, en } as Record<string, Record<string, string>>).t;
};

export default useLocale;
