import React, { useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { Pressable, View } from "react-native";
import type { AccessibilityState, GestureResponderEvent, StyleProp, ViewInstance, ViewStyle } from "react-native";
import Overlay from ".";
import { duration } from "../../../../assets/tokens/scale";
import { space } from "../../../../assets/tokens/primitives";
import Motion from "../Motion";
import { arrowOffset, VIEWPORT_PADDING } from "./position";
import type { Box, PlaceOptions, Placement, Side, Size } from "./position";

type AnchoredProps = {
  open: boolean;
  onChange: (open: boolean) => void;
  /** Dokununca paneli açıp kapatan öğe. */
  trigger: ReactNode;
  /** false ise tetikleyici olduğu gibi çizilir; açma işini çağıran bileşen yapar. */
  bindTrigger?: boolean;
  place: (options: PlaceOptions) => Placement;
  gap: number;
  closeOnBack?: boolean;
  closeOnOutside?: boolean;
  /** Açılırken `offset` kadar kayar; menüler geçişsiz açılır. */
  animated?: boolean;
  accessibilityLabel?: string;
  accessibilityRole?: "menu";
  containerStyle?: StyleProp<ViewStyle>;
  panelStyle?: StyleProp<ViewStyle>;
  children: (info: { side: Side; arrow: number }) => ReactNode;
};

type TriggerProps = {
  disabled?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  accessibilityState?: AccessibilityState;
};

// Panel tetikleyiciden dışarı doğru açılır
const OFFSET: Record<Side, [x: number, y: number]> = {
  top: [0, space[4]],
  bottom: [0, -space[4]],
  left: [space[4], 0],
  right: [-space[4], 0],
};

/** Bir öğeye bağlı açılan panel (Popover, Toggle Tip, buton menüleri). */
const Anchored: React.FC<AnchoredProps> = ({
  open,
  onChange,
  trigger,
  bindTrigger = true,
  place,
  gap,
  closeOnBack = true,
  closeOnOutside = true,
  animated = true,
  accessibilityLabel,
  accessibilityRole,
  containerStyle,
  panelStyle,
  children,
}) => {
  // refs
  const _anchor = useRef<ViewInstance>(null);

  // states
  const [box, setBox] = useState<Box>();
  const [panel, setPanel] = useState<Size>();

  // variables
  const toggle = () => onChange(!open);
  const disabled = React.isValidElement<TriggerProps>(trigger) && Boolean(trigger.props.disabled);
  const element =
    bindTrigger && React.isValidElement<TriggerProps>(trigger)
      ? React.cloneElement(trigger as ReactElement<TriggerProps>, {
          onPress: (event) => {
            trigger.props.onPress?.(event);
            toggle();
          },
          accessibilityState: { ...trigger.props.accessibilityState, expanded: open },
        })
      : trigger;

  // methods
  const measure = () => _anchor.current?.measureInWindow((x, y, width, height) => setBox({ x, y, width, height }));

  return (
    <View ref={_anchor} collapsable={false} style={[{ alignSelf: "flex-start" }, containerStyle]}>
      {/* Kendisi dokunma almayan tetikleyicilerde (Avatar, Text) dokunma buraya düşer */}
      {bindTrigger ? (
        <Pressable accessible={false} focusable={false} disabled={disabled} onPress={toggle}>
          {element}
        </Pressable>
      ) : (
        element
      )}
      <Overlay
        open={open}
        exitDuration={animated ? duration[180] : 0}
        onRequestClose={() => (closeOnBack ? onChange(false) : undefined)}
        onOutsidePress={() => (closeOnOutside ? onChange(false) : undefined)}
      >
        {({ entered, animated: motionAllowed, insets, viewport }) => {
          const ready = Boolean(box && panel && viewport.width > 0);
          const placement = box && panel && ready ? place({ trigger: box, panel, viewport, insets, gap }) : undefined;
          const visible = ready && entered;
          const moving = animated && motionAllowed;
          const [x, y] = moving ? OFFSET[placement?.side ?? "bottom"] : [0, 0];

          return (
            <Motion
              visible={visible}
              animated={moving}
              from={{ opacity: 0, x, y }}
              duration={duration[160]}
              accessibilityViewIsModal
              accessibilityLabel={accessibilityLabel}
              accessibilityRole={accessibilityRole}
              onLayout={({ nativeEvent }) => {
                const { width, height } = nativeEvent.layout;
                setPanel({ width, height });
                measure();
              }}
              style={[
                {
                  position: "absolute",
                  top: placement?.top ?? 0,
                  left: placement?.left ?? 0,
                  maxWidth: viewport.width > 0 ? viewport.width - 2 * VIEWPORT_PADDING : undefined,
                  maxHeight:
                    viewport.height > 0
                      ? viewport.height - insets.top - insets.bottom - 2 * VIEWPORT_PADDING
                      : undefined,
                },
                panelStyle,
              ]}
            >
              {children({
                side: placement?.side ?? "bottom",
                arrow: box && panel && placement ? arrowOffset(box, panel, placement) : 0,
              })}
            </Motion>
          );
        }}
      </Overlay>
    </View>
  );
};

Anchored.displayName = "Anchored";
export default Anchored;
