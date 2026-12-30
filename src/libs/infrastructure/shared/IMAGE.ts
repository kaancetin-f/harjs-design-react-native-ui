import type { ImageSourcePropType } from "react-native";

export type ImageSource = string | ImageSourcePropType;

/**
 * Web'deki gibi adres metni de, `require()` sonucu da kabul edilir. Next.js görsel dosyasını `{ src }`
 * nesnesi olarak verir; react-native-web ise `uri` bekler.
 */
export const toImageSource = (source: ImageSource): ImageSourcePropType => {
  if (typeof source === "string") return { uri: source };
  if (typeof source === "object" && "src" in source && typeof source.src === "string") return { uri: source.src };
  return source;
};
