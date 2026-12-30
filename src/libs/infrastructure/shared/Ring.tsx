import React from "react";
import { PixelRatio, StyleSheet, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { ringParts } from "./arc";

type RingProps = {
  /** Dış çap. */
  size: number;
  strokeWidth: number;
  color: string;
  /** Yayın başladığı açı: saat 12 yönünden, saat yönünde (derece). */
  start?: number;
  /** Yayın uzunluğu (derece); 360 tam halkadır. */
  sweep?: number;
  /** Yayın uçları yuvarlak biter. */
  rounded?: boolean;
  style?: StyleProp<ViewStyle>;
};

const styles = StyleSheet.create({
  // Yaylar sağdan sola düzende de aynı yöne döner
  root: { direction: "ltr" },
  layer: StyleSheet.absoluteFill,
  half: { position: "absolute", top: 0, overflow: "hidden" },
  whole: { position: "absolute", top: 0 },
  cap: { position: "absolute", top: 0 },
});

const rotated = (angle: number): ViewStyle => ({ transform: [{ rotate: `${angle}deg` }] });

/** Halka ya da halkanın bir yayı. Kenarlığı olan yuvarlak kutuların yarısı kırpılarak çizilir. */
const Ring: React.FC<RingProps> = ({ size, strokeWidth, color, start = 0, sweep = 360, rounded = false, style }) => {
  // variables
  // Yarım kutular tam piksele oturmazsa halkanın kenarı kırpılır
  const half = PixelRatio.roundToNearestPixel(size / 2);
  const line = PixelRatio.roundToNearestPixel(strokeWidth);
  const parts = ringParts(start, sweep);
  const box = { width: 2 * half, height: 2 * half };
  const circle = <View style={[box, { borderRadius: half, borderWidth: line, borderColor: color }]} />;
  const cap = { left: half - line / 2, width: line, height: line, borderRadius: line / 2, backgroundColor: color };

  // methods
  /** İçeriğin yalnız sağ yarısını gösterir. */
  const rightHalf = (content: React.ReactNode) => (
    <View style={[styles.half, { left: half, width: half, height: 2 * half }]}>
      <View style={[styles.whole, box, { left: -half }]}>{content}</View>
    </View>
  );

  return (
    <View style={[styles.root, box, style]}>
      {parts.type === "full" ? circle : null}
      {parts.type === "long"
        ? parts.halves.map((angle, index) => (
            <View key={index} style={[styles.layer, rotated(angle)]}>
              {rightHalf(circle)}
            </View>
          ))
        : null}
      {parts.type === "short" ? (
        <View style={[styles.layer, rotated(parts.clip)]}>
          {rightHalf(<View style={[styles.layer, rotated(parts.half)]}>{rightHalf(circle)}</View>)}
        </View>
      ) : null}
      {rounded && (parts.type === "long" || parts.type === "short")
        ? [start, start + sweep].map((angle, index) => (
            <View key={`cap-${index}`} style={[styles.layer, rotated(angle)]}>
              <View style={[styles.cap, cap]} />
            </View>
          ))
        : null}
    </View>
  );
};

Ring.displayName = "Ring";
export default Ring;
