import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import type IProps from "./IProps";
import { space } from "../../../assets/tokens/primitives";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import ToggleTipEN from "../../../libs/core/application/locales/toggle-tip/en";
import ToggleTipTR from "../../../libs/core/application/locales/toggle-tip/tr";
import Anchored from "../../../libs/infrastructure/shared/overlay/Anchored";
import { placeBeside } from "../../../libs/infrastructure/shared/overlay/position";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import Button from "../../form/button/Button";
import { Icon } from "../../icons";
import useStyles, { arrowPosition, CONTENT_SIZE, PANEL_SIZE } from "./styles";

const ARROW_SIDE = { top: "arrowTop", right: "arrowRight", bottom: "arrowBottom", left: "arrowLeft" } as const;

const ToggleTip: React.FC<IProps> = ({
  children,
  content,
  size = "md",
  open,
  defaultOpen = false,
  onOpenChange,
  config,
  style,
}) => {
  // states
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, ToggleTipTR, ToggleTipEN);

  // methods
  const changeOpen = (next: boolean) => {
    if (open) open.set(next);
    else setUncontrolled(next);
    onOpenChange?.(next);
  };

  return (
    <Anchored
      open={open?.get ?? uncontrolled}
      onChange={changeOpen}
      trigger={
        children ?? (
          <Button
            variant="borderless"
            color="gray"
            shape="circle"
            size={size}
            icon={{ element: config?.icon ?? <Icon icon="Info" /> }}
            accessibilityLabel={config?.texts?.trigger ?? t("ToggleTip.Trigger")}
          />
        )
      }
      place={(options) => placeBeside(config?.direction ?? "top", options)}
      gap={Math.max(0, config?.gap ?? space[8])}
      closeOnBack={config?.close?.back}
      closeOnOutside={config?.close?.outside}
      accessibilityLabel={config?.texts?.panel ?? t("ToggleTip.Panel")}
      panelStyle={[styles.panel, PANEL_SIZE[size], style]}
    >
      {({ side, arrow }) => (
        <>
          {config?.arrow ? (
            <View aria-hidden style={[styles.arrow, styles[ARROW_SIDE[side]], arrowPosition(side, arrow)]} />
          ) : null}
          <ScrollView style={styles.limit} contentContainerStyle={CONTENT_SIZE[size]}>
            <TextContent style={styles[size]}>{content}</TextContent>
          </ScrollView>
        </>
      )}
    </Anchored>
  );
};

ToggleTip.displayName = "ToggleTip";
export default ToggleTip;
