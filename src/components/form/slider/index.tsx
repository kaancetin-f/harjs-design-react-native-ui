import React, { useRef, useState } from "react";
import { I18nManager, Text, View } from "react-native";
import type { AccessibilityActionEvent, GestureResponderEvent, StyleProp, TextStyle, ViewStyle } from "react-native";
import type Props from "./Props";
import { radius, space } from "../../../assets/tokens/primitives";
import { TOUCH_TARGET } from "../../../assets/tokens/scale";
import useCleared from "../../../libs/core/application/hooks/useCleared";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import SliderEN from "../../../libs/core/application/locales/slider/en";
import SliderTR from "../../../libs/core/application/locales/slider/tr";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import ValidationText from "../../../libs/infrastructure/shared/ValidationText";
import {
  findThumb,
  fromPercent,
  getRange,
  moveThumb,
  normalizeValues,
  pickStacked,
  resolveScale,
  toPercent,
} from "./helpers";
import type { SliderCollision } from "./helpers";
import useStyles, { SLIDER_SIZE, sliderColors } from "./styles";
import Thumb from "./Thumb";

interface IDrag {
  index: number;
  /** Parmağın tuttuğu nokta ile tutamağın merkezi arasındaki fark (yüzde). */
  offset: number;
  values: number[];
  moved: boolean;
  /** Dokunmanın başladığı yer: rayda (yüzde) ve ekranda. */
  start: { percent: number; pageX: number; pageY: number };
}

/** Kaydırma niyeti sayılan en küçük hareket. */
const MOVE_THRESHOLD = 2;

const isSame = (first: number[], second: number[]) => first.every((item, index) => item === second[index]);

const Slider: React.FC<Props> = ({
  multiple,
  value,
  defaultValue,
  onChange,
  onChangeEnd,
  label,
  variant = "outlined",
  color = "primary",
  border = { radius: "full" },
  size = "md",
  orientation = "horizontal",
  disabled = false,
  readOnly = false,
  validation,
  config,
  style,
  accessibilityLabel,
  ...attributes
}) => {
  // refs
  const _drag = useRef<IDrag | null>(null);
  const _length = useRef(0);

  // states
  const [uncontrolled, setUncontrolled] = useState<number | number[] | undefined>(defaultValue);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const tones = useTones();
  const t = useLocale(config?.locale, SliderTR, SliderEN);
  useCleared(value, () => setUncontrolled(defaultValue));

  // variables
  const metrics = SLIDER_SIZE[size];
  const horizontal = orientation === "horizontal";
  const interactive = !disabled && !readOnly;
  const scale = resolveScale(config?.min, config?.max, config?.step);
  const thumb = config?.thumb;
  const pad = (thumb?.alignment ?? "contain") === "contain" ? metrics.thumb / 2 : 0;
  const gap = Math.max(0, thumb?.minSteps ?? 0) * scale.step;
  const current = value ?? uncontrolled ?? (multiple ? [scale.min, scale.max] : scale.min);
  const values = normalizeValues(Array.isArray(current) ? current : [current], scale);
  const range = getRange(values, config?.origin ?? "start", scale);
  const marks = (config?.marks ?? [])
    .map((mark) => (typeof mark === "number" ? { value: mark, label: undefined } : mark))
    .filter((mark) => mark.value >= scale.min && mark.value <= scale.max);
  const labels = marks.filter((mark) => mark.label !== undefined);
  const resolvedColor = validation?.text ? "red" : color;
  const colorsOf = (active: boolean) =>
    sliderColors(resolvedColor, variant, tones.color[resolvedColor], active && interactive, theme);
  const colors = colorsOf(false);
  const corner = { borderRadius: radius[border.radius] };
  const name = accessibilityLabel ?? label;
  const slop = Math.max(0, (TOUCH_TARGET - metrics.thumb) / 2);

  // refs
  const _titleStyle: StyleProp<TextStyle>[] = [styles.title, metrics.text];
  const _valueStyle: StyleProp<TextStyle>[] = [styles.value, metrics.text];
  if (!horizontal) _valueStyle.push(styles.valueVertical);
  if (disabled) {
    _titleStyle.push(styles.disabledText);
    _valueStyle.push(styles.disabledText);
  }

  const across = (metrics.thumb - metrics.track) / 2;
  const _trackStyle: StyleProp<ViewStyle>[] = [
    styles.track,
    corner,
    { backgroundColor: colors.track },
    horizontal
      ? { start: 0, end: 0, top: across, height: metrics.track }
      : { top: 0, bottom: 0, start: across, width: metrics.track },
  ];
  // Uçlara dayanan dolu kısım, tutamak payı kadar uzayıp rayın kenarına yetişir
  const before = range.start === 0 ? -pad : 0;
  const after = range.end === 100 ? -pad : 0;
  const _rangeStyle: StyleProp<ViewStyle>[] = [
    styles.track,
    corner,
    { backgroundColor: colors.range },
    horizontal
      ? {
          start: `${range.start}%`,
          end: `${100 - range.end}%`,
          marginStart: before,
          marginEnd: after,
          top: across,
          height: metrics.track,
        }
      : {
          bottom: `${range.start}%`,
          top: `${100 - range.end}%`,
          marginBottom: before,
          marginTop: after,
          start: across,
          width: metrics.track,
        },
  ];

  // methods
  const format = (item: number) =>
    config?.format?.(item) ?? item.toLocaleString(String(config?.locale ?? "tr"), { maximumFractionDigits: 20 });

  const emitChange = (next: number[]) => {
    if (value === undefined) setUncontrolled(multiple ? next : next[0]);
    if (multiple) onChange?.(next);
    else onChange?.(next[0]);
  };

  const emitChangeEnd = (next: number[]) => {
    if (multiple) onChangeEnd?.(next);
    else onChangeEnd?.(next[0]);
  };

  const move = (from: number[], index: number, target: number, collision: SliderCollision) =>
    moveThumb(from, index, target, { ...scale, gap, collision });

  /** Merkezi `percent` yüzdesine oturan `length` boyundaki öğenin yeri. */
  const place = (percent: number, length: number): ViewStyle =>
    horizontal
      ? { start: `${percent}%`, marginStart: -length / 2, top: (metrics.thumb - length) / 2 }
      : { bottom: `${percent}%`, marginBottom: -length / 2, start: (metrics.thumb - length) / 2 };

  const toRail = (pixels: number) => (pixels / Math.max(1, _length.current - pad * 2)) * 100;

  /** Parmağın raydaki yeri (yüzde). */
  const pointerPercent = ({ nativeEvent }: GestureResponderEvent, { percent, pageX, pageY }: IDrag["start"]) => {
    const dx = nativeEvent.pageX - pageX;
    return percent + toRail(horizontal ? (I18nManager.isRTL ? -dx : dx) : pageY - nativeEvent.pageY);
  };

  const dragTo = (drag: IDrag, percent: number) => {
    const target = fromPercent(percent - drag.offset, scale);
    const index = drag.moved ? drag.index : pickStacked(drag.values, drag.index, target);
    const next = move(drag.values, index, target, thumb?.collision ?? "none");
    if (isSame(next.values, drag.values)) return;

    if (next.index !== drag.index) setActiveIndex(next.index);
    drag.index = next.index;
    drag.values = next.values;
    drag.moved = true;
    emitChange(next.values);
  };

  const handleGrant = (event: GestureResponderEvent) => {
    const { locationX, locationY, pageX, pageY } = event.nativeEvent;
    const along = horizontal ? (I18nManager.isRTL ? _length.current - locationX : locationX) : _length.current - locationY;
    const percent = toRail(along - pad);
    const index = findThumb(values, fromPercent(percent, scale));
    const distance = percent - toPercent(values[index], scale);
    const grabbed = Math.abs(distance) <= toRail(metrics.thumb / 2 + space[6]);

    _drag.current = { index, offset: grabbed ? distance : 0, values, moved: false, start: { percent, pageX, pageY } };
    setActiveIndex(index);
    // Dikey slider, içinde durduğu listenin kaydırmasını durdurur; yatayda liste kaydırılabilir kalır
    return !horizontal;
  };

  const handleMove = (event: GestureResponderEvent) => {
    const drag = _drag.current;
    if (!drag || drag.values.length !== values.length) return;

    const { pageX, pageY } = event.nativeEvent;
    const travel = Math.abs(horizontal ? pageX - drag.start.pageX : pageY - drag.start.pageY);
    if (drag.moved || travel > MOVE_THRESHOLD) dragTo(drag, pointerPercent(event, drag.start));
  };

  const handleEnd = (event: GestureResponderEvent, released: boolean) => {
    const drag = _drag.current;
    if (!drag) return;

    // Raya dokunma parmak kalkınca işlenir; kaydırmaya dönen dokunma değeri değiştirmez
    if (released && !drag.moved && drag.offset === 0) dragTo(drag, pointerPercent(event, drag.start));
    _drag.current = null;
    setActiveIndex(null);
    if (drag.moved) emitChangeEnd(drag.values);
  };

  const handleAction = ({ nativeEvent }: AccessibilityActionEvent, index: number) => {
    const step = nativeEvent.actionName === "increment" ? scale.step : -scale.step;
    const next = move(values, index, values[index] + step, "none").values;
    if (!interactive || isSame(next, values)) return;

    emitChange(next);
    emitChangeEnd(next);
  };

  const getThumbText = (index: number): string => {
    const text = config?.texts?.thumb;
    if (typeof text === "function") return text(index);
    if (text) return text;
    if (values.length === 1) return t("Slider.Value");
    if (values.length === 2) return t(index === 0 ? "Slider.Minimum" : "Slider.Maximum");
    return t("Slider.Thumb", index + 1);
  };

  const getThumbName = (index: number) =>
    multiple ? [name, getThumbText(index)].filter(Boolean).join(", ") : (name ?? getThumbText(index));

  return (
    <View {...attributes} style={[styles.root, horizontal ? undefined : styles.rootVertical, style]}>
      {label || config?.showValue ? (
        <View style={[styles.header, horizontal ? undefined : styles.headerVertical]}>
          {label ? <Text style={_titleStyle}>{label}</Text> : null}
          {config?.showValue ? (
            <Text aria-hidden style={_valueStyle}>
              {values.map(format).join(" – ")}
            </Text>
          ) : null}
        </View>
      ) : null}

      <View style={[horizontal ? styles.body : styles.bodyVertical, disabled ? styles.disabled : undefined]}>
        <View
          hitSlop={slop}
          onLayout={({ nativeEvent }) => {
            _length.current = horizontal ? nativeEvent.layout.width : nativeEvent.layout.height;
          }}
          onStartShouldSetResponder={() => interactive && values.length > 0}
          onResponderGrant={handleGrant}
          onResponderMove={handleMove}
          onResponderRelease={(event) => handleEnd(event, true)}
          onResponderTerminate={(event) => handleEnd(event, false)}
          onResponderTerminationRequest={() => !_drag.current?.moved}
          style={horizontal ? { height: metrics.thumb } : { width: metrics.thumb }}
        >
          <View pointerEvents="none" style={_trackStyle} />
          <View
            pointerEvents="none"
            style={[
              styles.rail,
              horizontal ? { start: pad, end: pad, top: 0, bottom: 0 } : { top: pad, bottom: pad, start: 0, end: 0 },
            ]}
          >
            <View style={_rangeStyle} />
            {marks.map((mark) => {
              const percent = toPercent(mark.value, scale);
              const filled = percent >= range.start && percent <= range.end;
              return (
                <View
                  key={mark.value}
                  style={[styles.mark, place(percent, space[4]), filled ? { backgroundColor: colors.mark } : undefined]}
                />
              );
            })}
            {values.map((item, index) => (
              <Thumb
                // Tutamağın kimliği sırasıdır; değer sürüklerken değişir
                key={index}
                size={metrics.thumb}
                corner={border.radius}
                active={interactive && activeIndex === index}
                colors={colorsOf(activeIndex === index)}
                icon={typeof thumb?.icon === "function" ? thumb.icon(index) : thumb?.icon}
                bubble={thumb?.tooltip && activeIndex === index ? format(item) : undefined}
                horizontal={horizontal}
                accessibilityLabel={getThumbName(index)}
                accessibilityState={{ disabled }}
                accessibilityValue={{
                  min: index > 0 ? values[index - 1] : scale.min,
                  max: index < values.length - 1 ? values[index + 1] : scale.max,
                  now: item,
                  text: format(item),
                }}
                accessibilityActions={interactive ? [{ name: "increment" }, { name: "decrement" }] : undefined}
                onAccessibilityAction={(event) => handleAction(event, index)}
                style={place(toPercent(item, scale), metrics.thumb)}
              />
            ))}
          </View>
        </View>

        {labels.length > 0 ? (
          <View
            aria-hidden
            style={
              horizontal
                ? { height: styles.markType[metrics.mark].lineHeight, marginHorizontal: pad }
                : [styles.labelsVertical, { marginVertical: pad }]
            }
          >
            {labels.map((mark) => {
              const percent = toPercent(mark.value, scale);
              return (
                // Dikeyde etiketler sıfır yükseklikle akışta kalır; sütun en geniş etiket kadar olur
                <View
                  key={mark.value}
                  style={
                    horizontal ? [styles.label, { start: `${percent}%` }] : [styles.labelVertical, { bottom: `${percent}%` }]
                  }
                >
                  <TextContent style={[styles.markText, styles.markType[metrics.mark]]}>
                    {mark.label}
                  </TextContent>
                </View>
              );
            })}
          </View>
        ) : null}
      </View>

      <ValidationText text={validation?.text} />
    </View>
  );
};

Slider.displayName = "Slider";
export default Slider;
