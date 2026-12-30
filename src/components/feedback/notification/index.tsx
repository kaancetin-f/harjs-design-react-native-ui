import React, { useContext, useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import type { ViewStyle } from "react-native";
import type IProps from "./IProps";
import { space } from "../../../assets/tokens/primitives";
import { InsetsContext } from "../../../libs/core/application/contexts/Insets";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import NotificationEN from "../../../libs/core/application/locales/notification/en";
import NotificationTR from "../../../libs/core/application/locales/notification/tr";
import { getStackLayer, isStacked } from "./helpers";
import Item from "./Item";
import useStyles, { WIDTH } from "./styles";

const List: React.FC<IProps> = ({ items, direction, onClose, onPause, config }) => {
  // states
  const [expanded, setExpanded] = useState(false);
  const [touched, setTouched] = useState(false);
  const [heights, setHeights] = useState<Record<string, number>>({});

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, NotificationTR, NotificationEN);
  const insets = useContext(InsetsContext);
  const window = useWindowDimensions();

  // variables
  const edge = direction.startsWith("top") ? "top" : "bottom";
  const crowded = isStacked(items.length);
  // Yığın dağılınca bir sonraki yığın kapalı başlar
  if (expanded && !crowded) setExpanded(false);
  const stacked = crowded && !expanded;
  const frontHeight = heights[items[items.length - 1]?.id ?? ""] ?? 0;
  const paused = touched || (crowded && expanded);
  // En yeni bildirim kenara en yakın duran değil, listenin sonundakidir; altta liste ters dizilir
  const listStyle: ViewStyle = { flexDirection: edge === "top" ? "column" : "column-reverse" };
  const width = Math.min(WIDTH, window.width - 2 * space[16]);
  const wide = window.width > WIDTH + 2 * space[24];

  // methods
  const handleHeight = (id: string, height: number) =>
    setHeights((current) => (current[id] === height ? current : { ...current, [id]: height }));

  // useEffects
  // Dokunurken ve yığın açıkken süreler durur
  useEffect(() => onPause(paused), [paused, onPause]);

  // variables
  const children = items.map((item, index) => (
    <Item
      key={item.id}
      item={item}
      edge={edge}
      layer={stacked ? getStackLayer(index, items.length) : undefined}
      paused={paused}
      closeLabel={t("Notification.Close")}
      onClose={onClose}
      onHeight={handleHeight}
    />
  ));

  return (
    <View
      pointerEvents="box-none"
      onTouchStart={() => setTouched(true)}
      onTouchEnd={() => setTouched(false)}
      onTouchCancel={() => setTouched(false)}
      style={[
        styles.root,
        edge === "top" ? { top: insets.top + space[16] } : { bottom: insets.bottom + space[16] },
        wide
          ? direction.endsWith("left")
            ? { left: insets.left + space[24], right: undefined, width }
            : { right: insets.right + space[24], left: undefined, width }
          : { left: space[16], right: space[16] },
      ]}
    >
      {crowded ? (
        <Pressable accessible={false} onPress={() => setExpanded((current) => !current)}>
          {stacked ? (
            <View style={{ height: frontHeight }}>{children}</View>
          ) : (
            <ScrollView
              style={{ maxHeight: window.height - insets.top - insets.bottom - 2 * space[16] }}
              contentContainerStyle={[styles.list, listStyle]}
            >
              {children}
            </ScrollView>
          )}
        </Pressable>
      ) : (
        <View pointerEvents="box-none" style={[styles.list, listStyle]}>
          {children}
        </View>
      )}
    </View>
  );
};

const Notification: React.FC<IProps> = (props) =>
  props.items.length === 0 ? null : (
    // Web sürümü pointerEvents prop'unu iletmez; stil olarak verilir ki arkasındaki sayfa dokunulur kalsın
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "box-none" }]}>
      <List {...props} />
    </View>
  );

List.displayName = "Notification.List";
Notification.displayName = "Notification";
export default Notification;
