import React, { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import type IProps from "./IProps";
import { space } from "../../../assets/tokens/primitives";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import PopoverEN from "../../../libs/core/application/locales/popover/en";
import PopoverTR from "../../../libs/core/application/locales/popover/tr";
import Anchored from "../../../libs/infrastructure/shared/overlay/Anchored";
import { placeBeside } from "../../../libs/infrastructure/shared/overlay/position";
import type { PlaceOptions } from "../../../libs/infrastructure/shared/overlay/position";
import TextContent, { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import Button from "../../form/button/Button";
import useStyles from "./styles";

// Telefonda yanda yer olmadığı için panel tetikleyicinin altına, sığmazsa üstüne açılır
const place = (options: PlaceOptions) => placeBeside("bottom", options);

const Popover: React.FC<IProps> = ({ children, title, message, content, onConfirm, fullWidth, config, style }) => {
  // states
  const [open, setOpen] = useState(false);

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, PopoverTR, PopoverEN);

  // variables
  const withContent = hasContent(content);

  // methods
  const confirm = (value: boolean) => {
    onConfirm?.(value);
    setOpen(false);
  };

  return (
    <Anchored
      open={open}
      onChange={setOpen}
      trigger={children}
      place={place}
      gap={space[8]}
      accessibilityLabel={title ?? message}
      containerStyle={fullWidth ? { alignSelf: "stretch" } : undefined}
      panelStyle={[styles.panel, onConfirm && withContent ? styles.wide : undefined, style]}
    >
      {() => (
        <>
          {title ? (
            <View style={[styles.title, withContent ? styles.titleAboveContent : undefined]}>
              <Text accessibilityRole="header" style={styles.titleText}>
                {title}
              </Text>
            </View>
          ) : null}
          {message ? (
            <View style={[styles.message, title ? undefined : styles.messageAlone]}>
              <Text style={styles.messageText}>{message}</Text>
            </View>
          ) : null}
          {withContent ? (
            <ScrollView keyboardShouldPersistTaps="handled" style={styles.scroll} contentContainerStyle={styles.content}>
              <TextContent style={styles.contentText}>{content}</TextContent>
            </ScrollView>
          ) : null}
          {onConfirm ? (
            <View style={[styles.footer, withContent ? styles.footerBelowContent : undefined]}>
              <Button variant="outlined" color="gray" size="sm" onPress={() => confirm(false)}>
                {config?.buttons?.cancel ?? t("Popover.Cancel")}
              </Button>
              <Button color="green" size="sm" onPress={() => confirm(true)}>
                {config?.buttons?.okay ?? t("Popover.Okay")}
              </Button>
            </View>
          ) : null}
        </>
      )}
    </Anchored>
  );
};

Popover.displayName = "Popover";
export default Popover;
