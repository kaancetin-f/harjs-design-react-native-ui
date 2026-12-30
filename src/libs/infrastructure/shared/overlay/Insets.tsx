import React from "react";
import type { ReactNode } from "react";
import { StyleSheet } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { initialWindowMetrics, SafeAreaProvider } from "react-native-safe-area-context";

const EMPTY = { frame: { x: 0, y: 0, width: 0, height: 0 }, insets: { top: 0, right: 0, bottom: 0, left: 0 } };

const styles = StyleSheet.create({ passThrough: { pointerEvents: "box-none" } });

/** Çentik ve hareket çubuğu paylarını, uygulama SafeAreaProvider kurmamış olsa da okunur yapar. */
const Insets: React.FC<{ children: ReactNode; style?: StyleProp<ViewStyle> }> = ({ children, style }) => (
  // Web sürümü pointerEvents prop'unu iletmez; stil olarak verilir ki arkasındaki sayfa dokunulur kalsın
  <SafeAreaProvider initialMetrics={initialWindowMetrics ?? EMPTY} style={[style, styles.passThrough]}>
    {children}
  </SafeAreaProvider>
);

Insets.displayName = "Insets";
export default Insets;
