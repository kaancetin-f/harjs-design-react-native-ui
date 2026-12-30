import { useSyncExternalStore } from "react";
import { AccessibilityInfo } from "react-native";

// Ayar uygulama boyunca tektir; ilk bileşen sorunca okunur ve değişince bütün bileşenlere haber verilir
let reduced = false;
let watching = false;
const listeners = new Set<() => void>();

const update = (value: boolean) => {
  if (value === reduced) return;
  reduced = value;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  if (!watching) {
    watching = true;
    AccessibilityInfo.addEventListener("reduceMotionChanged", update);
    AccessibilityInfo.isReduceMotionEnabled().then(update, () => undefined);
  }
  return () => {
    listeners.delete(listener);
  };
};

/** Cihazda "hareketi azalt" açık mı? */
const useReducedMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => reduced,
    () => false,
  );

export default useReducedMotion;
