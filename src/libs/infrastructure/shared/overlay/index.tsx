import React, { useContext, useEffect, useId, useState } from "react";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Modal, Pressable, StyleSheet } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { EdgeInsets } from "react-native-safe-area-context";
import { duration } from "../../../../assets/tokens/scale";
import createStyles, { viewStyles } from "../createStyles";
import Insets from "./Insets";
import LayerSlot from "./LayerSlot";
import { LayerContext, pushOverlay } from "./stack";
import type { LayerName } from "./stack";
import usePresence from "./usePresence";

export type OverlayFrame = {
  /** Açık görünüme geçildi; panel geçişini bununla sürer. */
  entered: boolean;
  /** Hareketi azalt açıkken geçiş uygulanmaz. */
  animated: boolean;
  insets: EdgeInsets;
  viewport: { width: number; height: number };
};

type OverlayProps = {
  open: boolean;
  /** Android geri tuşu ve web'de Escape. */
  onRequestClose: () => void;
  /** Panelin dışına dokunma. */
  onOutsidePress?: () => void;
  /** Arkadaki içeriği karartır. */
  scrim?: boolean;
  exitDuration?: number;
  /** Bu pencere bir provider katmanıysa adı. */
  layer?: LayerName;
  children: (frame: OverlayFrame) => ReactNode;
};

const useStyles = createStyles((theme) =>
  viewStyles({
    fill: { flex: 1 },
    scrim: { ...StyleSheet.absoluteFill, backgroundColor: theme.color.transparentOverlay },
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  }),
);

const fade = { transitionProperty: "opacity", transitionDuration: duration[200], transitionTimingFunction: "ease" } as const;

const ORIENTATIONS = ["portrait", "portrait-upside-down", "landscape", "landscape-left", "landscape-right"] as const;

type SurfaceProps = Pick<OverlayProps, "onOutsidePress" | "scrim" | "children"> & { entered: boolean; id: string };

const Surface: React.FC<SurfaceProps> = ({ entered, id, scrim, onOutsidePress, children }) => {
  // states
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  // hooks
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const animated = !useReducedMotion();

  return (
    <>
      {scrim ? (
        <Animated.View
          aria-hidden
          style={[styles.scrim, entered ? styles.visible : styles.hidden, animated ? fade : undefined]}
        />
      ) : null}
      <KeyboardAvoidingView
        behavior="padding"
        pointerEvents={entered ? "box-none" : "none"}
        onLayout={({ nativeEvent }) => {
          const { width, height } = nativeEvent.layout;
          setViewport({ width, height });
        }}
        style={styles.fill}
      >
        <Pressable
          accessible={false}
          aria-hidden
          focusable={false}
          testID="har-overlay-backdrop"
          onPress={onOutsidePress}
          style={StyleSheet.absoluteFill}
        />
        {children({ entered, animated, insets, viewport })}
      </KeyboardAvoidingView>
      <LayerSlot host={id} />
    </>
  );
};

/** Bütün açılır katmanların ortak penceresi: karartma, geri tuşu, dışarı dokunma, klavye ve güvenli alan. */
const Overlay: React.FC<OverlayProps> = ({
  open,
  onRequestClose,
  exitDuration = duration[260],
  layer,
  children,
  ...surface
}) => {
  // hooks
  const id = useId();
  const layers = useContext(LayerContext);
  const reducedMotion = useReducedMotion();
  const { mounted, entered } = usePresence(open, reducedMotion ? 0 : exitDuration);

  // variables
  const hosts = Object.keys(layers).join();

  // useEffects
  useEffect(() => {
    if (!mounted) return;
    return pushOverlay({ id, layer, hosts: hosts ? (hosts.split(",") as LayerName[]) : [] });
  }, [mounted, id, layer, hosts]);

  if (!mounted) return null;

  return (
    <Modal
      visible
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      supportedOrientations={[...ORIENTATIONS]}
      // İşlem sürerken geri tuşu, üstünde yükleniyor katmanı duran pencereyi kapatmaz
      onRequestClose={() => {
        if (!layers.loading) onRequestClose();
      }}
    >
      <Insets>
        <Surface id={id} entered={entered} {...surface}>
          {children}
        </Surface>
      </Insets>
    </Modal>
  );
};

Surface.displayName = "Overlay.Surface";
Overlay.displayName = "Overlay";
export default Overlay;
