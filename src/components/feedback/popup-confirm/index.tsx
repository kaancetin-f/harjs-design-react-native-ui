import React from "react";
import { ScrollView, Text, View } from "react-native";
import type { ViewStyle } from "react-native";
import Animated from "react-native-reanimated";
import type IProps from "./IProps";
import { space } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import PopupConfirmEN from "../../../libs/core/application/locales/popup-confirm/en";
import PopupConfirmTR from "../../../libs/core/application/locales/popup-confirm/tr";
import Overlay from "../../../libs/infrastructure/shared/overlay";
import Button from "../../form/button/Button";
import { Icon } from "../../icons";
import { motion } from "../modal/styles";
import { normalizeStatus } from "../notification/helpers";
import { getPopupConfirmConfig } from "./helpers";
import useStyles, { PHONE_WIDTH } from "./styles";

/** `useConfirm().ask()` ile açılan onay penceresi. */
const PopupConfirm: React.FC<IProps> = ({ title, message, status, isOpen, buttons, onConfirm, config }) => {
  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, PopupConfirmTR, PopupConfirmEN);

  // variables
  const visual = getPopupConfirmConfig(typeof status === "number" ? normalizeStatus(status) : status);

  return (
    <Overlay
      open={isOpen}
      scrim
      layer="confirm"
      onRequestClose={() => onConfirm(false)}
      onOutsidePress={() => onConfirm(false)}
    >
      {({ entered, animated, insets, viewport }) => {
        // variables
        const phone = viewport.width <= PHONE_WIDTH;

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
              role="alertdialog"
              accessibilityViewIsModal
              accessibilityLabel={title}
              style={[
                styles.panel,
                entered ? styles.entered : styles.exited,
                animated ? (motion as ViewStyle) : undefined,
              ]}
            >
              <ScrollView style={{ flexGrow: 0, flexShrink: 1 }} contentContainerStyle={styles.body}>
                <View aria-hidden style={styles.mark}>
                  <Icon icon={visual.icon} size={iconSize.md} color={styles.icon[visual.kind]} />
                </View>
                <View style={styles.content}>
                  <Text accessibilityRole="header" style={styles.title}>
                    {title}
                  </Text>
                  {message ? <Text style={styles.message}>{message}</Text> : null}
                </View>
              </ScrollView>
              <View style={[styles.footer, phone ? undefined : styles.footerRow]}>
                {buttons?.cancel ? (
                  <Button
                    variant="outlined"
                    color="gray"
                    fullWidth={phone}
                    {...buttons.cancel}
                    onPress={(event) => {
                      buttons.cancel?.onPress?.(event);
                      onConfirm(false);
                    }}
                  >
                    {buttons.cancel.children ?? t("PopupConfirm.Cancel")}
                  </Button>
                ) : null}
                <Button
                  color={visual.color}
                  fullWidth={phone}
                  {...buttons?.okay}
                  onPress={(event) => {
                    buttons?.okay?.onPress?.(event);
                    onConfirm(true);
                  }}
                >
                  {buttons?.okay?.children ?? t("PopupConfirm.Okay")}
                </Button>
              </View>
            </Animated.View>
          </View>
        );
      }}
    </Overlay>
  );
};

PopupConfirm.displayName = "PopupConfirm";
export default PopupConfirm;
