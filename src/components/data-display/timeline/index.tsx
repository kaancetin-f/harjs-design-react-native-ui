import React, { useCallback, useState } from "react";
import type { ReactElement } from "react";
import { View } from "react-native";
import type IProps from "./IProps";
import type { ITimelineItemProps } from "./IProps";
import { radius } from "../../../assets/tokens/primitives";
import { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import { TimelineContext } from "./context";
import { itemSide } from "./helpers";
import Item from "./Item";

const TimelineBase: React.FC<IProps> = ({
  children,
  variant = "filled",
  color = "primary",
  size = "md",
  border = { radius: "full" },
  config,
  ...attributes
}) => {
  // states
  const [oppositeWidth, setOppositeWidth] = useState<number>();

  // variables
  const items = React.Children.toArray(children).filter((child): child is ReactElement<ITimelineItemProps> =>
    React.isValidElement(child),
  );
  const hasOpposite = items.some((item) => hasContent(item.props.opposite));

  // methods
  const handleOppositeWidth = useCallback(
    (width: number) => setOppositeWidth((current) => (current === undefined || width > current ? width : current)),
    [],
  );

  return (
    <View role="list" {...attributes}>
      {items.map((item, index) => {
        const next = items[index + 1];

        return (
          <TimelineContext.Provider
            key={item.key}
            value={{
              color,
              variant,
              size,
              radius: radius[border.radius],
              side: itemSide(config?.side, index, item.props.config?.side),
              alternate: config?.side === "alternate",
              connectorType: config?.connector?.type ?? "solid",
              hasConnector: Boolean(next) || Boolean(config?.connector?.last),
              nextIsDot: Boolean(next) && !hasContent(next.props.indicator),
              oppositeWidth: hasOpposite ? (oppositeWidth ?? 0) : undefined,
              onOppositeWidth: handleOppositeWidth,
            }}
          >
            {item}
          </TimelineContext.Provider>
        );
      })}
    </View>
  );
};

type TimelineComponent = typeof TimelineBase & { Item: typeof Item };

const Timeline = TimelineBase as TimelineComponent;
Timeline.Item = Item;
Timeline.displayName = "Timeline";

export default Timeline;
