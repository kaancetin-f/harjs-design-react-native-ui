import React, { useMemo, useState } from "react";
import { Animated, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type { NotificationItem } from "./IProps";
import { duration, iconSize } from "../../../assets/tokens/scale";
import useReducedMotion from "../../../libs/core/application/hooks/useReducedMotion";
import useTransition from "../../../libs/core/application/hooks/useTransition";
import Motion from "../../../libs/infrastructure/shared/Motion";
import useSwipe from "../../../libs/infrastructure/shared/useSwipe";
import type { Icons } from "../../../libs/infrastructure/types";
import Button from "../../form/button/Button";
import { Icon } from "../../icons";
import Spinner from "../spinner";
import type { StackLayer } from "./helpers";
import useStyles, { ENTER_FROM, STEP } from "./styles";
import Timeline from "./Timeline";
import type { NotificationStatus } from "./types";

const STATUS_ICON: Record<NotificationStatus, Icons> = {
  information: "Info",
  success: "CheckCircle",
  warning: "ExclamationCircle",
  error: "XCircle",
};

type ItemProps = {
  item: NotificationItem;
  edge: "top" | "bottom";
  /** Yığındaki yeri; liste açıkken verilmez. */
  layer?: StackLayer;
  paused: boolean;
  closeLabel: string;
  onClose: (id: string) => void;
  /** Yığının yüksekliği öndeki bildirimden gelir. */
  onHeight: (id: string, height: number) => void;
};

const Item: React.FC<ItemProps> = ({ item, edge, layer, paused, closeLabel, onClose, onHeight }) => {
  // states
  // Katman başka bir pencereye taşınınca öğe yeniden kurulur; giriş hareketi yalnız yeni bildirimde oynar
  const [entering] = useState(() => Date.now() - item.createdAt < duration[280]);

  // hooks
  const styles = useStyles();
  const reducedMotion = useReducedMotion();
  // Her render'da yeniden hesaplanırsa süren çizgi sıçrar
  const elapsed = useMemo(() => Date.now() - item.startedAt, [item.startedAt]);
  const swipe = useSwipe({ directions: ["left", "right"], onDismiss: () => onClose(item.id) });

  const shift = useTransition(layer ? layer.step * (edge === "top" ? STEP : -STEP) : 0, {
    duration: duration[220],
    animated: !reducedMotion,
  });

  // variables
  const urgent = item.status === "error" || item.status === "warning";
  const timed = !item.pending && item.duration > 0 && Number.isFinite(item.duration);

  // refs
  const _layerStyle: StyleProp<ViewStyle> = layer ? [styles.stacked, { [edge]: 0, zIndex: layer.step }] : undefined;

  return (
    <Animated.View
      onLayout={({ nativeEvent }) => onHeight(item.id, nativeEvent.layout.height)}
      style={[_layerStyle, { transform: [{ translateY: shift }] }]}
    >
      <Animated.View {...swipe.handlers} style={swipe.style}>
        <Motion
          visible
          appear={entering}
          animated={!reducedMotion}
          from={ENTER_FROM[edge]}
          duration={duration[280]}
          accessibilityRole={urgent ? "alert" : undefined}
          accessibilityLiveRegion={urgent ? "assertive" : "polite"}
          style={styles.item}
        >
          <View aria-hidden style={styles.status}>
            {item.pending ? (
              <Spinner size="sm" status="information" label="" />
            ) : (
              <Icon icon={STATUS_ICON[item.status]} size={iconSize.lg} color={styles.icon[item.status]} />
            )}
          </View>
          <View style={styles.content}>
            <Text style={styles.title}>{item.title}</Text>
            {item.message ? <Text style={styles.message}>{item.message}</Text> : null}
          </View>
          <Button
            variant="borderless"
            color="gray"
            size="sm"
            shape="square"
            accessibilityLabel={closeLabel}
            icon={{ element: <Icon icon="X" size={iconSize.md} /> }}
            onPress={() => onClose(item.id)}
            style={styles.close}
          />
          {/* Yığında yalnız öndeki bildirimin süresi görünür */}
          {timed && (!layer || layer.front) ? (
            <View aria-hidden style={styles.track}>
              <Timeline key={item.startedAt} total={item.duration} elapsed={elapsed} paused={paused} />
            </View>
          ) : null}
        </Motion>
      </Animated.View>
    </Animated.View>
  );
};

Item.displayName = "NotificationItem";
export default Item;
