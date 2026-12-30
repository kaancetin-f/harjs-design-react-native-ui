import { createContext } from "react";

/**
 * Web'de ikon rengi `currentColor` ile üst elemandan gelir; React Native'de böyle bir miras yoktur.
 * Button gibi bileşenler içlerindeki Icon'a renk ve boyutu bu context ile verir.
 */
export const GraphicContext = createContext<{ color?: string; size?: number }>({});
