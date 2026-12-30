/** `upperCase` dönüşümü: Türkçe harfleri ASCII büyük harf karşılığına çevirir. */
export const convertToUpperCase = (text: string) =>
  text
    .replace(/[şŞ]/g, "S")
    .replace(/[ıI]/g, "I")
    .replace(/[çÇ]/g, "C")
    .replace(/[ğĞ]/g, "G")
    .replace(/[öÖ]/g, "O")
    .replace(/[üÜ]/g, "U")
    .replace(/[a-z]/g, (match) => match.toUpperCase());

export type Separators = { group: string; decimal: string };

/** formatToParts iOS'taki Hermes'te yoktur; ayırıcılar biçimlenmiş bir sayıdan okunur. */
export const getSeparators = (locale: Intl.LocalesArgument): Separators => {
  const marks = new Intl.NumberFormat(locale).format(1234567.8).match(/[^\d٠-٩]/g) ?? [];
  return { group: (marks.length > 1 && marks[0]) || ",", decimal: marks[marks.length - 1] ?? "." };
};

/** Yazılan metinde yalnız rakam, tek bir ondalık ayırıcı ve baştaki eksiyi bırakır. */
export const cleanDecimal = (text: string, decimal: string): string => {
  const negative = text.trim().startsWith("-") ? "-" : "";
  const [integer, ...fraction] = [...text].filter((char) => /\d/.test(char) || char === decimal).join("").split(decimal);
  return negative + integer + (fraction.length > 0 ? decimal + fraction.join("") : "");
};

/**
 * Yazarken binlik ayırıcı ekler. Sondaki ondalık ayırıcı ve sıfırlar korunur, yoksa kullanıcı "1,05"
 * yazamazdı. `raw`, uygulamaya verilen noktalı değerdir.
 */
export const formatTyped = (
  text: string,
  { group, decimal }: Separators,
  maximumFraction: number,
): { text: string; raw: string } => {
  const [digits, fraction] = cleanDecimal(text.replace("-", ""), decimal).split(decimal);
  const integer = digits.replace(/^0+(?=\d)/, "") || (fraction === undefined ? "" : "0");
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, group);
  if (fraction === undefined || maximumFraction === 0) return { text: grouped, raw: integer };

  const kept = fraction.slice(0, maximumFraction);
  return { text: grouped + decimal + kept, raw: kept ? `${integer}.${kept}` : integer };
};
