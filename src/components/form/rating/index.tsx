import React, { useRef, useState } from "react";
import { I18nManager, Text, View } from "react-native";
import type { AccessibilityActionEvent, GestureResponderEvent } from "react-native";
import type IProps from "./IProps";
import { TOUCH_TARGET } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import RatingEN from "../../../libs/core/application/locales/rating/en";
import RatingTR from "../../../libs/core/application/locales/rating/tr";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import ValidationText from "../../../libs/infrastructure/shared/ValidationText";
import { Icon } from "../../icons";
import { clampRating, getCount, getItemFill, getNextRating, getTouchValue } from "./helpers";
import useStyles, { GLYPH_RATIO, RATING_SIZE } from "./styles";

const Rating: React.FC<IProps> = ({
  value,
  defaultValue = 0,
  onChange,
  label,
  description,
  color = "primary",
  size = "md",
  disabled = false,
  readOnly = false,
  validation,
  config,
  style,
  accessibilityLabel,
  ...attributes
}) => {
  // refs
  const _startX = useRef({ page: 0, local: 0 });

  // states
  const [preview, setPreview] = useState<number | null>(null);

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const tones = useTones();
  const t = useLocale(config?.locale, RatingTR, RatingEN);
  const [stored, setStored] = useControlled(value, defaultValue, onChange);

  // variables
  const metrics = RATING_SIZE[size];
  const count = getCount(config?.count);
  const half = config?.half ?? false;
  const clear = config?.clear ?? false;
  const interactive = !disabled && !readOnly;
  const current = clampRating(stored, count);
  const displayed = interactive && preview !== null ? preview : current;
  const items = Array.from({ length: count }, (_, index) => index + 1);
  const box = { width: metrics.item, height: metrics.item };
  const text = styles.labelType[metrics.text];
  const slop = Math.max(0, (TOUCH_TARGET - metrics.item) / 2);

  // methods
  const getValueText = (rating: number) =>
    config?.texts?.value?.(rating, count) ??
    t("Rating.Value", rating.toLocaleString(String(config?.locale ?? "tr"), { maximumFractionDigits: 2 }), count);

  const select = (next: number) => {
    if (next !== current) setStored(next);
    else if (clear) setStored(0);
  };

  // Parmak çocukların ya da bileşenin dışına çıksa da yer, dokunmanın başladığı noktaya göre hesaplanır
  const touchValue = ({ nativeEvent }: GestureResponderEvent) => {
    const x = _startX.current.local + nativeEvent.pageX - _startX.current.page;
    return getTouchValue(I18nManager.isRTL ? count * metrics.item - x : x, metrics.item, { count, half });
  };

  const handleGrant = (event: GestureResponderEvent) => {
    _startX.current = { page: event.nativeEvent.pageX, local: event.nativeEvent.locationX };
    setPreview(touchValue(event));
  };

  const handleRelease = (event: GestureResponderEvent) => {
    setPreview(null);
    select(touchValue(event));
  };

  const handleAction = ({ nativeEvent }: AccessibilityActionEvent) => {
    const key = nativeEvent.actionName === "increment" ? "ArrowRight" : "ArrowLeft";
    const next = getNextRating(current, key, { count, half, clear, rtl: false });
    if (interactive && next !== undefined && next !== current) setStored(next);
  };

  const renderShape = (item: number, filled: boolean) => {
    const icon = config?.icon;
    const content = typeof icon === "function" ? icon(item) : (icon ?? <Icon icon="Star-Fill" />);

    return (
      <GraphicContext.Provider
        value={{
          color: filled ? tones.color[validation?.text ? "red" : color].solid : theme.color.iconDisabled,
          size: metrics.item,
        }}
      >
        <View style={[styles.shape, box, !filled && icon !== undefined ? styles.empty : undefined]}>
          <TextContent style={{ fontSize: metrics.item * GLYPH_RATIO, lineHeight: metrics.item }}>
            {content}
          </TextContent>
        </View>
      </GraphicContext.Provider>
    );
  };

  return (
    <View {...attributes} style={[styles.root, style]}>
      {label ? (
        <Text style={[styles.label, text, disabled ? styles.disabledText : undefined]}>{label}</Text>
      ) : null}
      <View
        accessible
        accessibilityRole={readOnly ? "image" : "adjustable"}
        accessibilityLabel={
          readOnly
            ? [accessibilityLabel ?? label, getValueText(current)].filter(Boolean).join(": ")
            : (accessibilityLabel ?? label ?? t("Rating.Label"))
        }
        accessibilityHint={description}
        accessibilityState={{ disabled }}
        accessibilityValue={readOnly ? undefined : { min: 0, max: count, now: current, text: getValueText(current) }}
        accessibilityActions={interactive ? [{ name: "increment" }, { name: "decrement" }] : undefined}
        onAccessibilityAction={handleAction}
        hitSlop={{ top: slop, bottom: slop }}
        onStartShouldSetResponder={() => interactive}
        onResponderGrant={handleGrant}
        onResponderMove={(event) => setPreview(touchValue(event))}
        onResponderRelease={handleRelease}
        onResponderTerminate={() => setPreview(null)}
        style={[styles.control, disabled ? styles.disabled : undefined]}
      >
        {items.map((item) => {
          const fill = getItemFill(item, displayed, config?.highlight ?? "fill");
          return (
            <View key={item} pointerEvents="none" style={box}>
              {fill < 100 ? renderShape(item, false) : null}
              {fill > 0 ? (
                <View style={[styles.clip, { height: metrics.item, width: (metrics.item * fill) / 100 }]}>
                  {renderShape(item, true)}
                </View>
              ) : null}
            </View>
          );
        })}
      </View>
      {description ? (
        <Text style={[styles.description, text, disabled ? styles.disabledText : undefined]}>{description}</Text>
      ) : null}
      <ValidationText text={validation?.text} />
    </View>
  );
};

Rating.displayName = "Rating";
export default Rating;
