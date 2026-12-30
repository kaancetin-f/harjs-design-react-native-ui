import React from "react";
import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import type { IItemProps } from "./IProps";
import Item from "./Item";
import { defined, parseColumns, placeCells } from "../helpers";

const GridBase: React.FC<IProps> = ({
  children,
  columns = 1,
  alignItems = "stretch",
  gap = 0,
  rowGap = gap,
  columnGap = gap,
  width,
  height,
  style,
  ...attributes
}) => {
  // variables
  const cells = React.Children.toArray(children);
  const rows = placeCells(
    cells.map((cell) =>
      React.isValidElement(cell) && cell.type === Item ? (cell as ReactElement<IItemProps>).props.colSpan : 1,
    ),
    parseColumns(columns),
  );

  // refs
  const _gridStyle: StyleProp<ViewStyle>[] = [{ gap: rowGap }, defined({ width, height }), style];

  return (
    <View {...attributes} style={_gridStyle}>
      {rows.map((row, rowIndex) => (
        <View key={`row-${rowIndex}`} style={{ flexDirection: "row", alignItems, gap: columnGap }}>
          {row.map(({ index, span, weight }, position) => (
            // Hücre, kapladığı sütunların arasındaki boşluğu da kendi genişliğine katar
            <View
              key={index === null ? `rest-${position}` : `cell-${index}`}
              style={{ flexGrow: weight, flexShrink: 1, flexBasis: columnGap * (span - 1), minWidth: 0 }}
            >
              {index === null ? null : cells[index]}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

type GridComponent = typeof GridBase & { Item: typeof Item };

const Grid = GridBase as GridComponent;
Grid.Item = Item;
Grid.displayName = "Grid";

export default Grid;
