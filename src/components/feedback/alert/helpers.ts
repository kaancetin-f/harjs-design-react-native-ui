export type TextPart = { text: string; emphasized: boolean };

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Metni vurgulanacak sözcüklerden böler; büyük/küçük harf ayrımı yapmaz, uzun olan eşleşme öndedir. */
export const splitEmphasis = (text: string, terms: string[] = []): TextPart[] => {
  const unique = [...new Set(terms.filter((term) => term.length > 0))];
  if (unique.length === 0) return [{ text, emphasized: false }];

  const pattern = unique
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join("|");

  // Yakalama grubu yüzünden tek sıradaki parçalar eşleşmelerdir
  return text
    .split(new RegExp(`(${pattern})`, "gi"))
    .map((part, index) => ({ text: part, emphasized: index % 2 === 1 }))
    .filter((part) => part.text !== "");
};
