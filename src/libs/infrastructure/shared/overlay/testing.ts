import { act } from "@testing-library/react-native";

/** Açılış iki kare, kapanış geçiş süresi kadar sürer; dokunmalar ancak o zaman kabul edilir. */
export const settle = (ms = 80) => act(async () => new Promise<void>((resolve) => setTimeout(resolve, ms)));
