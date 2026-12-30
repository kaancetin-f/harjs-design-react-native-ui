import React, { useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import type { LayoutRectangle, ScrollViewInstance, StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { space, stroke } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import TabsEN from "../../../libs/core/application/locales/tabs/en";
import TabsTR from "../../../libs/core/application/locales/tabs/tr";
import SlideIndicator from "../../../libs/infrastructure/shared/SlideIndicator";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import Button from "../../form/button";
import { Icon } from "../../icons";
import { clampIndex, scrollOffset } from "./helpers";
import useStyles from "./styles";

const Tabs: React.FC<IProps> = ({
  tabs = [],
  activeTab,
  defaultActiveTab = 0,
  variant = "underline",
  orientation = "horizontal",
  onChange,
  onClose,
  config,
  style,
  ...attributes
}) => {
  // refs
  const _scroll = useRef<ScrollViewInstance>(null);
  const _offset = useRef(0);
  const _viewport = useRef(0);

  // states
  const [uncontrolledTab, setUncontrolledTab] = useState(defaultActiveTab);
  const [rects, setRects] = useState<Record<number, LayoutRectangle>>({});

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, TabsTR, TabsEN);

  // variables
  const horizontal = orientation === "horizontal";
  const segmented = variant === "segmented";
  const currentTab = clampIndex(activeTab ?? uncontrolledTab, tabs.length);
  const rect = rects[currentTab];
  const edged = variant === "underline" || variant === "folder";
  const indicatorRect =
    rect === undefined || segmented
      ? rect
      : horizontal
        ? { x: rect.x, y: rect.y + rect.height - stroke[2], width: rect.width, height: stroke[2] }
        : { x: rect.x + rect.width - stroke[2], y: rect.y, width: stroke[2], height: rect.height };

  // refs
  const _listStyle: StyleProp<ViewStyle>[] = [horizontal ? undefined : styles.listVertical];
  if (segmented) _listStyle.push(styles.segmentedList);

  const _rowStyle: StyleProp<ViewStyle>[] = [horizontal ? styles.row : undefined];
  if (segmented) _rowStyle.push(styles.segmentedRow);
  else if (variant !== "underline") _rowStyle.push(styles.spaced);

  // methods
  const selectTab = (index: number) => {
    if (index === currentTab) return;
    if (activeTab === undefined) setUncontrolledTab(index);
    onChange?.(index);
  };

  const handleItemLayout = (index: number, layout: LayoutRectangle) =>
    setRects((current) => ({ ...current, [index]: layout }));

  const itemStyle = (active: boolean): StyleProp<ViewStyle>[] => {
    const _itemStyle: StyleProp<ViewStyle>[] = [styles.item];
    if (variant === "underline" && horizontal) _itemStyle.push(styles.underline);
    if (variant === "pill") _itemStyle.push(styles.pill, active ? styles.pillActive : undefined);
    if (segmented) _itemStyle.push(styles.segmented);
    if (variant === "folder") {
      _itemStyle.push(horizontal ? styles.folder : styles.folderVertical);
      if (active) _itemStyle.push(styles.folderActive, horizontal ? undefined : styles.folderActiveVertical);
    }
    return _itemStyle;
  };

  // useEffects
  // Seçilen sekme görünmüyorsa listeyi ona kaydır
  useEffect(() => {
    if (!rect) return;
    const start = horizontal ? rect.x : rect.y;
    const next = scrollOffset(start, horizontal ? rect.width : rect.height, _offset.current, _viewport.current);
    if (next !== undefined) _scroll.current?.scrollTo(horizontal ? { x: next } : { y: next });
  }, [rect, horizontal]);

  return (
    <View {...attributes} style={[horizontal ? undefined : styles.vertical, style]}>
      <View accessibilityRole="tablist" style={_listStyle}>
        {edged ? <View style={[styles.edge, horizontal ? styles.edgeHorizontal : styles.edgeVertical]} /> : null}
        <ScrollView
          ref={_scroll}
          horizontal={horizontal}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          scrollEventThrottle={space[16]}
          onScroll={({ nativeEvent }) => {
            _offset.current = horizontal ? nativeEvent.contentOffset.x : nativeEvent.contentOffset.y;
          }}
          onLayout={({ nativeEvent }) => {
            _viewport.current = horizontal ? nativeEvent.layout.width : nativeEvent.layout.height;
          }}
          style={styles.list}
          contentContainerStyle={_rowStyle}
        >
          {segmented && indicatorRect ? (
            <SlideIndicator rect={indicatorRect} style={styles.segmentedIndicator} />
          ) : null}
          {tabs.map((tab, index) => {
            const active = index === currentTab;
            const neutral = segmented || variant === "minimal";
            const colors =
              styles.itemColor[tab.disabled ? "disabled" : active ? (neutral ? "neutral" : "active") : "default"];
            const closable = Boolean(tab.config?.canBeClosed);

            return (
              <View
                key={`${tab.title}-${index}`}
                onLayout={({ nativeEvent }) => handleItemLayout(index, nativeEvent.layout)}
                style={itemStyle(active)}
              >
                <Pressable
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active, disabled: Boolean(tab.disabled) }}
                  disabled={tab.disabled}
                  onPress={() => selectTab(index)}
                  style={({ pressed }) => [
                    styles.tab,
                    horizontal ? undefined : styles.tabVertical,
                    closable ? styles.closable : undefined,
                    pressed && !(segmented && active) ? styles.pressed : undefined,
                  ]}
                >
                  <GraphicContext.Provider value={{ color: colors.icon, size: iconSize.md }}>
                    {tab.icon?.position === "end" ? null : tab.icon?.element}
                    <Text
                      numberOfLines={1}
                      style={[styles.label, active && segmented ? styles.strong : undefined, { color: colors.text }]}
                    >
                      {tab.title}
                    </Text>
                    {tab.icon?.position === "end" ? tab.icon.element : null}
                  </GraphicContext.Provider>
                </Pressable>
                {closable ? (
                  <Button
                    variant="borderless"
                    color="gray"
                    size="xs"
                    shape="circle"
                    border={{ radius: "full" }}
                    accessibilityLabel={t("Tabs.Close", tab.title)}
                    icon={{ element: <Icon icon="X" size={iconSize.xs} /> }}
                    onPress={() => onClose?.(index)}
                    style={styles.close}
                  />
                ) : null}
              </View>
            );
          })}
          {variant === "underline" && indicatorRect ? (
            <SlideIndicator rect={indicatorRect} style={styles.underlineIndicator} />
          ) : null}
        </ScrollView>
      </View>

      <View style={horizontal ? styles.content : styles.contentVertical}>
        <TextContent style={styles.text}>{tabs[currentTab]?.content}</TextContent>
      </View>
    </View>
  );
};

Tabs.displayName = "Tabs";
export default Tabs;
