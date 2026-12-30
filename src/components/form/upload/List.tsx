import React from "react";
import { View } from "react-native";
import { FileButtons, FileCopy, Thumb } from "./FileParts";
import type { FileActions, FileViewProps } from "./FileParts";
import { getFileState } from "./helpers";
import useStyles from "./styles";

type ListProps = { type: "list" | "grid"; direction: "row" | "column"; items: FileViewProps[] } & FileActions;

const List: React.FC<ListProps> = ({ type, direction, items, ...actions }) => {
  // hooks
  const styles = useStyles();

  return (
    <View role="list" style={[styles.list, direction === "row" ? styles.row : undefined]}>
      {items.map((item) => {
        const colors = styles.state[getFileState(item.progress?.status, item.error)];
        const surface = { backgroundColor: colors.surface, borderColor: colors.border };
        const buttons = <FileButtons file={item.file} locale={item.locale} {...actions} />;

        return type === "grid" && direction === "row" ? (
          <View key={item.file.name} role="listitem" style={[styles.item, styles.tile, surface]}>
            <View style={styles.tileTop}>
              <Thumb {...item} />
              {buttons}
            </View>
            <View style={[styles.body, styles.tileBody]}>
              <FileCopy {...item} />
            </View>
          </View>
        ) : (
          <View
            key={item.file.name}
            role="listitem"
            style={[styles.item, direction === "row" ? styles.itemWide : undefined, surface]}
          >
            <Thumb {...item} />
            <View style={styles.body}>
              <FileCopy {...item} />
            </View>
            {buttons}
          </View>
        );
      })}
    </View>
  );
};

List.displayName = "Upload.List";
export default List;
