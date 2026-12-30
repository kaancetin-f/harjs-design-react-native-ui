import type { ImageSourcePropType } from "react-native";

export type ImageSource = string | ImageSourcePropType;

/** Web'deki gibi adres metni de, `require()` sonucu da kabul edilir. */
export const toImageSource = (source: ImageSource): ImageSourcePropType =>
  typeof source === "string" ? { uri: source } : source;
