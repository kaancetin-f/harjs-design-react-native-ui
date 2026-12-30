import React from "react";
import { ScrollView, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import Animated from "react-native-reanimated";
import type IProps from "./IProps";
import { radius, space } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import ModalEN from "../../../libs/core/application/locales/modal/en";
import ModalTR from "../../../libs/core/application/locales/modal/tr";
import Overlay from "../../../libs/infrastructure/shared/overlay";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import Button from "../../form/button/Button";
import { Icon } from "../../icons";
import Popover from "../popover";
import useStyles, { MODAL_WIDTH, motion, TABLET_WIDTH } from "./styles";

const Modal: React.FC<IProps> = ({
  children,
  open,
  title,
  description,
  footer,
  size = "lg",
  border = { radius: "8" },
  closePopover,
  onClose,
  disableCloseOnBackdrop,
  disableCloseOnBack,
  config,
  style,
  ...attributes
}) => {
  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, ModalTR, ModalEN);

  // variables
  const full = size === "full";
  const titled = Boolean(title || description);

  // methods
  const close = () => {
    onClose?.();
    open.set(false);
  };

  // variables
  const closeButton = (
    <Button
      variant="borderless"
      color="gray"
      size="sm"
      shape="square"
      accessibilityLabel={t("Modal.Close")}
      icon={{ element: <Icon icon="X" size={iconSize.md} /> }}
      onPress={closePopover ? undefined : close}
    />
  );

  return (
    <Overlay
      open={open.get}
      scrim
      onRequestClose={() => (disableCloseOnBack ? undefined : close())}
      onOutsidePress={() => (disableCloseOnBackdrop ? undefined : close())}
    >
      {({ entered, animated, insets, viewport }) => {
        // refs
        const _panelStyle: StyleProp<ViewStyle>[] = [
          styles.panel,
          { borderRadius: radius[border.radius] },
          full
            ? styles.full
            : { width: viewport.width >= TABLET_WIDTH ? MODAL_WIDTH[size as keyof typeof MODAL_WIDTH] : "100%" },
          entered ? styles.entered : styles.exited,
          style,
          animated ? (motion as ViewStyle) : undefined,
        ];

        return (
          <View
            pointerEvents="box-none"
            style={[
              styles.frame,
              {
                paddingTop: insets.top + space[16],
                paddingBottom: insets.bottom + space[16],
                paddingLeft: insets.left + space[16],
                paddingRight: insets.right + space[16],
              },
            ]}
          >
            <Animated.View
              role="dialog"
              accessibilityViewIsModal
              accessibilityLabel={title ?? description}
              {...attributes}
              style={_panelStyle}
            >
              <View style={titled ? styles.header : styles.bare}>
                {titled ? (
                  <View style={styles.heading}>
                    {title ? (
                      <Text accessibilityRole="header" numberOfLines={1} style={styles.title}>
                        {title}
                      </Text>
                    ) : null}
                    {description ? <Text style={styles.description}>{description}</Text> : null}
                  </View>
                ) : null}
                {closePopover ? <Popover {...closePopover}>{closeButton}</Popover> : closeButton}
              </View>

              {config?.freeContent ? (
                <View style={[styles.free, full ? styles.grow : undefined]}>
                  <TextContent style={styles.text}>{children}</TextContent>
                </View>
              ) : (
                <ScrollView
                  keyboardShouldPersistTaps="handled"
                  style={[styles.scroll, full ? styles.grow : undefined]}
                  contentContainerStyle={styles.content}
                >
                  <TextContent style={styles.text}>{children}</TextContent>
                </ScrollView>
              )}

              {footer ? <View style={styles.footer}>{footer}</View> : null}
            </Animated.View>
          </View>
        );
      }}
    </Overlay>
  );
};

Modal.displayName = "Modal";
export default Modal;
