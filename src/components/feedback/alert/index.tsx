import React from "react";
import { Text, View } from "react-native";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import type IProps from "./IProps";
import type { AlertMessage } from "./IProps";
import { radius } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import type { Icons } from "../../../libs/infrastructure/types";
import { Icon } from "../../icons";
import { splitEmphasis } from "./helpers";
import useStyles, { BAR } from "./styles";

const STATUS_ICON: Record<NonNullable<IProps["status"]>, Icons> = {
  information: "Info",
  success: "CheckCircle",
  warning: "ExclamationCircle",
  danger: "XCircle",
};

const BAR_SIDE = { start: "barStart", end: "barEnd", top: "barTop", bottom: "barBottom" } as const;

const Alert: React.FC<IProps> = ({
  children,
  heading,
  message,
  variant = "surface",
  status = "information",
  border = { radius: "8" },
  emphasize,
  icon,
  config,
  style,
  ...attributes
}) => {
  // hooks
  const styles = useStyles();

  // variables
  const tone = styles.tones[status];
  const filled = variant === "filled";
  const surface = variant === "surface" || variant === "surface-borderless";
  const neutral = variant === "outlined" || variant === "dashed";
  const iconColor = filled ? styles.onDark : tone.icon;
  const textColor = filled ? styles.onDark : heading ? styles.afterHeading : styles.primary;
  const bar = config?.bar === true ? {} : config?.bar || undefined;
  const barSide = bar?.side ?? "start";
  const barSize = BAR[bar?.size ?? "3"];

  // refs
  const _alertStyle: StyleProp<ViewStyle>[] = [
    styles.root,
    { borderRadius: radius[border.radius], borderColor: "transparent" },
  ];
  if (filled) _alertStyle.push({ backgroundColor: tone.solid, borderColor: tone.solid });
  if (surface) _alertStyle.push({ backgroundColor: tone.weak });
  if (variant === "surface") _alertStyle.push({ borderColor: tone.border });
  if (neutral) _alertStyle.push({ backgroundColor: styles.neutral.surface, borderColor: styles.neutral.border });
  if (variant === "dashed") _alertStyle.push(styles.dashed);
  if (variant === "borderless") _alertStyle.push(styles.flush);
  _alertStyle.push(style);

  const _textStyle: StyleProp<TextStyle>[] = [styles.text, { color: textColor }];

  // methods
  const renderText = (text: string, extra?: TextStyle) => (
    <Text style={[_textStyle, extra]}>
      {splitEmphasis(text, emphasize).map((part, index) =>
        part.emphasized ? (
          <Text
            key={`${part.text}-${index}`}
            style={[styles.emphasis, { backgroundColor: filled ? styles.tagOnDark : styles.tag }]}
          >
            {part.text}
          </Text>
        ) : (
          part.text
        ),
      )}
    </Text>
  );

  const renderList = (items: AlertMessage[]): React.ReactNode =>
    items.map((item, index) =>
      Array.isArray(item) ? (
        <View key={`group-${index}`} style={[styles.list, styles.group]}>
          {renderList(item)}
        </View>
      ) : (
        <View key={`${item}-${index}`} style={styles.message}>
          <View style={[styles.bullet, { backgroundColor: textColor }]} />
          {renderText(item, styles.messageText)}
        </View>
      ),
    );

  // variables
  const mark = (
    <View aria-hidden style={styles.icon}>
      <GraphicContext.Provider value={{ color: iconColor, size: iconSize.md }}>
        {icon?.element ?? <Icon icon={STATUS_ICON[status]} />}
      </GraphicContext.Provider>
    </View>
  );

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion={status === "danger" || status === "warning" ? "assertive" : "polite"}
      {...attributes}
      style={_alertStyle}
    >
      {icon?.position === "end" ? null : mark}
      <View style={styles.body}>
        {heading ? <Text style={[styles.heading, filled ? { color: styles.onDark } : undefined]}>{heading}</Text> : null}
        {Array.isArray(message) ? (
          <View style={styles.list}>{renderList(message)}</View>
        ) : message ? (
          renderText(message)
        ) : (
          <TextContent style={_textStyle}>{children}</TextContent>
        )}
      </View>
      {icon?.position === "end" ? mark : null}
      {bar ? (
        <View
          aria-hidden
          style={[
            styles.bar,
            styles[BAR_SIDE[barSide]],
            barSide === "start" || barSide === "end" ? { width: barSize } : { height: barSize },
            { backgroundColor: iconColor },
          ]}
        />
      ) : null}
    </View>
  );
};

Alert.displayName = "Alert";
export default Alert;
