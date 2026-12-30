import type { ReactNode } from "react";

/** Yalnız düz metin büyütülür; iç içe elemanlar olduğu gibi kalır. */
export const toUpper = (children: ReactNode, upperCase?: boolean): ReactNode =>
  upperCase && typeof children === "string" ? children.toLocaleUpperCase() : children;

/** Harf aralığı Figma'da font boyutunun oranıdır; React Native nokta ister. */
export const tracking = (fontSize: number, ratio: number) => fontSize * ratio;
