import { createContext, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

/** Bir provider'ın bütün pencerelerin üstünde duran içeriği. */
export type LayerName = "confirm" | "toast" | "loading";
export type Layers = Partial<Record<LayerName, ReactNode>>;

export type OverlayEntry = { id: string; layer?: LayerName; hosts: LayerName[] };

/**
 * React Native'de her Modal ayrı bir penceredir ve kökteki içeriğin üstünü örter. Bildirim, onay ve yükleniyor
 * katmanları bu yüzden kökte sabit durmaz; o an en üstte olan pencerenin içinde çizilir.
 */
export const LayerContext = createContext<Layers>({});

let stack: OverlayEntry[] = [];
const listeners = new Set<() => void>();

const update = (next: OverlayEntry[]) => {
  stack = next;
  listeners.forEach((listener) => listener());
};

export const pushOverlay = (entry: OverlayEntry) => {
  update([...stack, entry]);
  return () => update(stack.filter((item) => item !== entry));
};

/** Katmanı çizecek pencere; açık pencere yoksa undefined, yani kök. Katman kendi penceresinin içine çizilmez. */
export const hostOf = (entries: OverlayEntry[], layer: LayerName): string | undefined => {
  for (let index = entries.length - 1; index >= 0; index -= 1) {
    const entry = entries[index];
    if (entry.layer !== layer && entry.hosts.includes(layer)) return entry.id;
  }
  return undefined;
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useOverlayStack = () =>
  useSyncExternalStore(
    subscribe,
    () => stack,
    () => stack,
  );
