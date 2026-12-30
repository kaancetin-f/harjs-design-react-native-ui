import { createContext } from "react";
import type CheckboxProps from "../Props";

/** Grubun öğelerine geçen ortak ayarlar; öğenin kendi prop'u önceliklidir. */
export type ChoiceGroupValue = Pick<CheckboxProps, "variant" | "color" | "border" | "size" | "upperCase" | "disabled"> & {
  invalid?: boolean;
};

export const CheckboxGroupContext = createContext<ChoiceGroupValue>({});
