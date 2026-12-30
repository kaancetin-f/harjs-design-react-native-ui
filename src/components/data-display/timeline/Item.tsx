import React, { useContext } from "react";
import { View } from "react-native";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import type { ITimelineItemProps } from "./IProps";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import Line from "../../../libs/infrastructure/shared/Line";
import TextContent, { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import { TimelineContext } from "./context";
import { indicatorColors } from "./helpers";
import useStyles, { CONNECTOR, neutralTone, TIMELINE_SIZE } from "./styles";

const Item: React.FC<ITimelineItemProps> = ({
  children,
  title,
  description,
  opposite,
  indicator,
  color,
  config,
  style,
  ...attributes
}) => {
  // hooks
  const timeline = useContext(TimelineContext);
  const theme = useTheme();
  const tones = useTones();
  const styles = useStyles();

  // variables
  const metrics = TIMELINE_SIZE[timeline.size];
  const name = color ?? timeline.color;
  const tone = name === "gray" ? neutralTone(tones.color.gray, theme) : tones.color[name];
  const isDot = !hasContent(indicator);
  const colors = indicatorColors(timeline.variant, tone, isDot, name === "white");
  const connectorType = config?.connector?.type ?? timeline.connectorType;
  const atStart = timeline.side === "start";
  const hasOpposite = timeline.alternate || timeline.oppositeWidth !== undefined || hasContent(opposite);
  // İçeriğin ilk satırı işaretin ortasına hizalanır
  const firstLine = (metrics.indicator - metrics.title.lineHeight) / 2;
  // Noktanın çevresindeki boşluk iki yandan kapanır, çizgi kesintisiz görünür
  const dotGap = (metrics.indicator - metrics.dot) / 2;
  const box = isDot ? metrics.dot : metrics.indicator;
  const inset = metrics.title.fontSize;

  // refs
  const _indicatorStyle: StyleProp<ViewStyle>[] = [
    styles.indicator,
    {
      width: box,
      height: box,
      borderRadius: timeline.radius,
      backgroundColor: colors.background,
      borderColor: colors.border,
    },
  ];
  if (isDot) _indicatorStyle.push({ marginVertical: dotGap });

  const _contentStyle: StyleProp<ViewStyle>[] = [
    styles.content,
    { paddingTop: firstLine, paddingBottom: timeline.hasConnector ? metrics.gap : 0 },
    atStart ? { paddingRight: inset, alignItems: "flex-end" } : { paddingLeft: inset },
  ];

  const _align: TextStyle = { textAlign: atStart ? "right" : "left" };

  return (
    <View {...attributes} style={[atStart ? styles.itemReversed : styles.item, style]}>
      {hasOpposite ? (
        <View
          onLayout={
            timeline.alternate
              ? undefined
              : (event) => timeline.onOppositeWidth(Math.ceil(event.nativeEvent.layout.width))
          }
          style={[
            timeline.alternate ? styles.half : [styles.opposite, { minWidth: timeline.oppositeWidth }],
            { paddingTop: firstLine },
            atStart ? { paddingLeft: inset } : { paddingRight: inset, alignItems: "flex-end" },
          ]}
        >
          <TextContent style={[styles.secondary, metrics.title, { textAlign: atStart ? "left" : "right" }]}>
            {opposite}
          </TextContent>
        </View>
      ) : null}

      <View style={styles.axis}>
        <View aria-hidden={isDot || undefined} style={_indicatorStyle}>
          <GraphicContext.Provider value={{ color: colors.text, size: metrics.icon }}>
            <TextContent allowFontScaling={false} style={[styles.mark, metrics.mark, { color: colors.text }]}>
              {indicator}
            </TextContent>
          </GraphicContext.Provider>
        </View>
        {timeline.hasConnector ? (
          <Line
            vertical
            type={connectorType}
            thickness={CONNECTOR[connectorType]}
            color={styles.connector}
            style={[
              styles.line,
              { marginTop: isDot ? -dotGap : 0, marginBottom: timeline.nextIsDot ? -dotGap : 0 },
            ]}
          />
        ) : null}
      </View>

      <View style={_contentStyle}>
        <TextContent style={[styles.title, metrics.title, _align]}>{title}</TextContent>
        <TextContent style={[styles.secondary, metrics.description, _align]}>{description}</TextContent>
        <TextContent style={[styles.body, metrics.title, _align]}>{children}</TextContent>
      </View>
    </View>
  );
};

Item.displayName = "Timeline.Item";
export default Item;
