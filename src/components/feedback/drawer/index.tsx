import React, { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Animated as NativeAnimated, ScrollView, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import Animated from "react-native-reanimated";
import type IProps from "./IProps";
import { radius, space } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useValidation from "../../../libs/core/application/hooks/useValidation";
import DrawerEN from "../../../libs/core/application/locales/drawer/en";
import DrawerTR from "../../../libs/core/application/locales/drawer/tr";
import injectErrors from "../../../libs/infrastructure/shared/injectErrors";
import Overlay from "../../../libs/infrastructure/shared/overlay";
import TextContent, { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import useSwipe from "../../../libs/infrastructure/shared/useSwipe";
import type { TabProps } from "../../../libs/infrastructure/types";
import Tabs from "../../data-display/tabs";
import { clampIndex } from "../../data-display/tabs/helpers";
import Button from "../../form/button/Button";
import { Icon } from "../../icons";
import useStyles, { DRAWER_WIDTH, motion } from "./styles";

// Panel kapalıyken kendi boyu kadar dışarıdadır
const OUTSIDE = {
  left: { transform: [{ translateX: "-100%" }] },
  right: { transform: [{ translateX: "100%" }] },
  bottom: { transform: [{ translateY: "100%" }] },
} as const;
const INSIDE = {
  left: { transform: [{ translateX: "0%" }] },
  right: { transform: [{ translateX: "0%" }] },
  bottom: { transform: [{ translateY: "0%" }] },
} as const;

const NO_RULES: never[] = [];

const Drawer = <T extends object>({
  children,
  open,
  title,
  placement = "right",
  size = "sm",
  border,
  tabs = [],
  activeTab,
  onChange,
  onClose,
  disableCloseOnBackdrop,
  disableCloseOnBack,
  disableCloseOnSwipe,
  validation,
  config,
  style,
  ...attributes
}: IProps<T>) => {
  // states
  const [uncontrolledTab, setUncontrolledTab] = useState(config?.tabs?.defaultActiveTab ?? 0);

  // variables
  const panels: TabProps[] = tabs.length > 0 ? tabs : hasContent(children) ? [{ title: "", content: children }] : [];
  const currentTab = clampIndex(activeTab ?? uncontrolledTab, panels.length);
  const bottom = placement === "bottom";

  // hooks
  const { errors, onSubmit, setSubmit } = useValidation<T>(
    validation?.data ?? ({} as T),
    validation?.rules ?? NO_RULES,
    validation?.rules.some((rule) => rule.step) ? currentTab + 1 : undefined,
  );

  // methods
  const finish = () => {
    onClose?.(currentTab);
    open.set(false);
    setSubmit(false);
  };

  const close = () => {
    if (!validation) finish();
    else {
      onSubmit((valid) => {
        if (valid) finish();
        // Çekilen panel, form geçersizse yerine döner
        else swipe.reset();
      });
    }
  };

  const selectTab = (index: number) => {
    if (activeTab === undefined) setUncontrolledTab(index);
    onChange?.(index);
  };

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, DrawerTR, DrawerEN);
  const swipe = useSwipe({
    directions: [bottom ? "down" : placement],
    onDismiss: close,
    disabled: disableCloseOnSwipe,
  });

  // useEffects
  // Çekilerek kapanan panel yeniden açılınca yerinden başlasın
  const { reset } = swipe;
  useEffect(() => {
    if (open.get) reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset her render'da yenilenir, yalnız açılış izlenir
  }, [open.get]);

  // variables
  const withErrors = (node: ReactNode) => (validation ? injectErrors(node, errors) : node);
  const closeButton = (
    <Button
      variant="borderless"
      color="gray"
      size="sm"
      shape="square"
      accessibilityLabel={t("Drawer.Close")}
      icon={{ element: <Icon icon="X" size={iconSize.md} /> }}
      onPress={close}
    />
  );
  const content =
    panels.length > 1 ? (
      <Tabs
        {...config?.tabs}
        config={{ locale: config?.locale, ...config?.tabs?.config }}
        tabs={panels.map((panel) => ({ ...panel, content: withErrors(panel.content) }))}
        activeTab={currentTab}
        onChange={selectTab}
      />
    ) : (
      <TextContent style={styles.text}>{withErrors(panels[0]?.content)}</TextContent>
    );

  return (
    <Overlay
      open={open.get}
      scrim
      onRequestClose={() => (disableCloseOnBack ? undefined : close())}
      onOutsidePress={() => (disableCloseOnBackdrop ? undefined : close())}
    >
      {({ entered, animated, insets }) => {
        // refs
        const corner = radius[border?.radius ?? (bottom ? "16" : "0")];
        const _panelStyle: StyleProp<ViewStyle>[] = [
          styles.panel,
          bottom
            ? { borderTopLeftRadius: corner, borderTopRightRadius: corner, paddingBottom: insets.bottom }
            : { flex: 1, borderRadius: corner, paddingTop: insets.top, paddingBottom: insets.bottom },
        ];
        if (bottom && size === "full") _panelStyle.push(styles.fill);
        if (placement === "left") _panelStyle.push({ paddingLeft: insets.left });
        if (placement === "right") _panelStyle.push({ paddingRight: insets.right });
        _panelStyle.push(style);

        const header = (
          <View {...(bottom ? swipe.handlers : undefined)}>
            {bottom && !disableCloseOnSwipe ? <View aria-hidden style={styles.handle} /> : null}
            {title ? (
              <View style={[styles.header, bottom ? styles.headerBelowHandle : undefined]}>
                <Text accessibilityRole="header" numberOfLines={1} style={styles.title}>
                  {title}
                </Text>
                {closeButton}
              </View>
            ) : (
              // Alt panelde başlık yoksa tutamacın çevresi çekme alanıdır
              <View style={bottom ? { height: space[20] } : undefined} />
            )}
          </View>
        );

        return (
          <View
            pointerEvents="box-none"
            style={
              bottom
                ? [styles.bottom, { paddingTop: size === "full" ? insets.top : insets.top + space[40] }]
                : [styles[placement], { width: DRAWER_WIDTH[size] }]
            }
          >
            <NativeAnimated.View
              {...(bottom ? undefined : swipe.handlers)}
              pointerEvents="box-none"
              style={[bottom ? styles.slide : styles.fill, bottom && size === "full" ? styles.fill : undefined, swipe.style]}
            >
              <Animated.View
                style={[
                  bottom ? styles.slide : styles.fill,
                  bottom && size === "full" ? styles.fill : undefined,
                  (entered ? INSIDE : OUTSIDE)[placement],
                  animated ? motion : undefined,
                ]}
              >
                <View
                  role="dialog"
                  accessibilityViewIsModal
                  accessibilityLabel={title}
                  {...attributes}
                  style={_panelStyle}
                >
                  {header}
                  {title ? null : <View style={styles.bare}>{closeButton}</View>}
                  {config?.freeContent ? (
                    <View style={styles.free}>{content}</View>
                  ) : (
                    <ScrollView
                      keyboardShouldPersistTaps="handled"
                      style={styles.scroll}
                      contentContainerStyle={[styles.content, title || bottom ? undefined : styles.untitled]}
                    >
                      {content}
                    </ScrollView>
                  )}
                </View>
              </Animated.View>
            </NativeAnimated.View>
          </View>
        );
      }}
    </Overlay>
  );
};

Drawer.displayName = "Drawer";
export default Drawer;
