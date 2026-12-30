import React, { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { iconSize } from "../../../assets/tokens/scale";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import TableEN from "../../../libs/core/application/locales/table/en";
import TableTR from "../../../libs/core/application/locales/table/tr";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import type { TableColumnProps } from "../../../libs/infrastructure/types";
import SearchField from "../../form/search-field";
import { Icon } from "../../icons";
import Pagination from "../../navigation/pagination";
import { clampPage } from "../../navigation/pagination/helpers";
import EmptyState from "../empty-state";
import CheckCell from "./CheckCell";
import {
  getCellText,
  getColumnField,
  getColumnValue,
  getColumnWidths,
  getSelectionState,
  matchesSearch,
  nextSortDirection,
  sortRows,
} from "./helpers";
import type { Sort } from "./helpers";
import useStyles, { CHECK_WIDTH, COLUMN_WIDTH, JUSTIFY } from "./styles";

const SORT_ICON = { asc: "ArrowUp", desc: "ArrowDown" } as const;
const SORT_TEXT = { asc: "Table.Sort.Ascending", desc: "Table.Sort.Descending" } as const;

const Table = <T extends object>({
  trackBy,
  title,
  description,
  extra,
  data,
  columns,
  rowBackgroundColor,
  selections,
  selectionDisabled,
  previousSelections,
  sortedParams,
  onRowPress,
  pagination,
  config,
  style,
  ...attributes
}: IProps<T>) => {
  // variables
  const positions = trackBy ? undefined : new Map(data.map((item, index) => [item, index]));
  const keyOf = (item: T) => trackBy?.(item) ?? String(positions?.get(item));
  const previousKeys = previousSelections?.map(keyOf).join("\n");

  // states
  const [width, setWidth] = useState(0);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<Sort<T>>();
  const [perPage, setPerPage] = useState(pagination?.perPage ?? data.length);
  const [appliedPerPage, setAppliedPerPage] = useState(pagination?.perPage);
  // Uygulama sayfa boyunu değiştirince iç değerin yerini alır
  if (appliedPerPage !== pagination?.perPage) {
    setAppliedPerPage(pagination?.perPage);
    setPerPage(pagination?.perPage ?? data.length);
  }
  // states -> Selection; başka sayfadaki öğeler de burada kalır
  const [selected, setSelected] = useState<T[]>(previousSelections ?? []);
  const [appliedKeys, setAppliedKeys] = useState(previousKeys);
  // Dışarıdan yeni bir seçim gelince iç seçimin yerini alır
  if (appliedKeys !== previousKeys) {
    setAppliedKeys(previousKeys);
    setSelected(previousSelections ?? []);
  }

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const t = useLocale(config?.locale, TableTR, TableEN);
  const [currentPage, setCurrentPage] = useControlled(pagination?.currentPage, 1);

  // variables
  const locale = String(config?.locale ?? "tr");
  const isServerSide = Boolean(config?.isServerSide);
  const globalSearch = config?.globalSearch;
  const visible = columns.filter((column) => column.isShow !== false);
  const matching =
    isServerSide || !search.trim()
      ? data
      : data.filter((item) =>
          matchesSearch(
            visible.map((column) => getColumnValue(item, column.key)),
            search,
            locale,
          ),
        );
  const sorted = isServerSide ? matching : sortRows(matching, sort, columns, locale);
  const totalRecords = isServerSide ? (pagination?.totalRecords ?? data.length) : sorted.length;
  const page = clampPage(currentPage, Math.ceil(totalRecords / perPage));
  const rows = pagination && !isServerSide ? sorted.slice((page - 1) * perPage, page * perPage) : sorted;

  const selectable = selections !== undefined;
  const selectedKeys = new Set(selected.map(keyOf));
  const rowStates = rows.map((item) => ({ item, key: keyOf(item), disabled: Boolean(selectionDisabled?.(item)) }));
  const selectionState = getSelectionState(rowStates, selectedKeys);

  const widths = getColumnWidths(
    visible.map((column) => column.config?.width),
    width - (selectable ? CHECK_WIDTH : 0),
    COLUMN_WIDTH,
  );
  const hasHeader = Boolean(title || description || extra || globalSearch);

  // methods
  const changePage = (nextPage: number, nextPerPage: number) => {
    setCurrentPage(nextPage);
    setPerPage(nextPerPage);
    pagination?.onChange?.(nextPage, nextPerPage);
  };

  const handleSearch = (text: string) => {
    setSearch(text);
    if (typeof globalSearch === "object") globalSearch.onChange?.(text);
    if (pagination && page !== 1) changePage(1, perPage);
  };

  const handleSort = (field: keyof T) => {
    const direction = nextSortDirection(sort?.key === field ? sort.direction : undefined);
    const next = direction ? [{ key: field, direction }] : [];
    setSort(next[0]);
    if (isServerSide) {
      const query = next.map((item) => `${encodeURIComponent(String(item.key))}=${item.direction}`).join("&");
      sortedParams?.(next, query);
    }
  };

  const select = (next: T[]) => {
    setSelected(next);
    selections?.(next);
  };

  const toggleRow = (item: T, key: string) =>
    select(selectedKeys.has(key) ? selected.filter((entry) => keyOf(entry) !== key) : [...selected, item]);

  const toggleAll = () => {
    const enabled = rowStates.filter((row) => !row.disabled);
    const pageKeys = new Set(enabled.map((row) => row.key));
    const others = selected.filter((item) => !pageKeys.has(keyOf(item)));
    select(selectionState === "all" ? others : [...others, ...enabled.map((row) => row.item)]);
  };

  const renderHead = (column: TableColumnProps<T>, index: number) => {
    const field = getColumnField(column.key);
    const sortable = Boolean(config?.isProperties) && column.config?.isProperties !== false && field !== undefined;
    const direction = sortable && sort?.key === field ? sort.direction : null;
    const _cellStyle: StyleProp<ViewStyle>[] = [
      styles.headCell,
      { width: widths[index], justifyContent: JUSTIFY[column.config?.alignContent ?? "left"] },
    ];
    if (index > 0) _cellStyle.push(styles.divider);

    const text = (
      <Text numberOfLines={1} style={styles.headText}>
        {column.title}
      </Text>
    );
    if (!sortable) {
      return (
        <View key={`${String(field)}-${index}`} style={_cellStyle}>
          {text}
        </View>
      );
    }

    return (
      <Pressable
        key={`${String(field)}-${index}`}
        accessibilityRole="button"
        accessibilityLabel={t("Table.Sort.Label", column.title ?? String(field))}
        accessibilityValue={direction ? { text: t(SORT_TEXT[direction]) } : undefined}
        onPress={() => handleSort(field)}
        style={({ pressed }) => [_cellStyle, pressed ? styles.pressed : undefined]}
      >
        <Icon
          icon={direction ? SORT_ICON[direction] : "ArrowDownUp"}
          size={iconSize.sm}
          color={direction ? theme.color.iconBrand : theme.color.iconSecondary}
        />
        {text}
      </Pressable>
    );
  };

  const renderCell = (item: T, column: TableColumnProps<T>, index: number) => {
    const align = column.config?.alignContent ?? "left";
    return (
      <View
        key={`${String(getColumnField(column.key))}-${index}`}
        style={[styles.cell, { width: widths[index], justifyContent: JUSTIFY[align] }]}
      >
        <TextContent
          numberOfLines={column.config?.textWrap === "nowrap" ? 1 : undefined}
          style={[styles.text, { textAlign: align }]}
        >
          {column.render ? column.render(item) : getCellText(getColumnValue(item, column.key), locale)}
        </TextContent>
      </View>
    );
  };

  const renderRow = ({ item, key, disabled }: (typeof rowStates)[number], index: number) => {
    const checked = selectable && selectedKeys.has(key);
    const background = rowBackgroundColor?.(item);
    const cells = visible.map((column, columnIndex) => renderCell(item, column, columnIndex));

    // refs
    const _rowStyle: StyleProp<ViewStyle>[] = [styles.row];
    if (index < rows.length - 1) _rowStyle.push(styles.line);
    if (config?.isStriped && index % 2 === 1) _rowStyle.push(styles.striped);
    if (background) _rowStyle.push({ backgroundColor: background });
    if (checked) _rowStyle.push(styles.selected);

    return (
      <View key={key} style={_rowStyle}>
        {selectable ? (
          <CheckCell
            checked={checked}
            disabled={disabled}
            label={t("Table.Select.Row", getCellText(getColumnValue(item, visible[0]?.key), locale) || key)}
            onPress={() => toggleRow(item, key)}
          />
        ) : null}
        {onRowPress ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => onRowPress(item)}
            style={({ pressed }) => [styles.row, pressed ? styles.pressed : undefined]}
          >
            {cells}
          </Pressable>
        ) : (
          cells
        )}
      </View>
    );
  };

  // variables
  const body = rowStates.map(renderRow);

  return (
    <View {...attributes} style={[styles.root, style]}>
      {hasHeader ? (
        <View style={styles.header}>
          {title || description ? (
            <View style={styles.copy}>
              {title ? (
                <Text accessibilityRole="header" style={styles.title}>
                  {title}
                </Text>
              ) : null}
              {description ? <Text style={styles.description}>{description}</Text> : null}
            </View>
          ) : null}
          {globalSearch ? (
            <SearchField
              size="sm"
              value={search}
              onChange={handleSearch}
              placeholder={
                (typeof globalSearch === "object" ? globalSearch.placeholder : undefined) ??
                t("Table.Search.Global.Placeholder")
              }
              config={{ locale: config?.locale }}
            />
          ) : null}
          <TextContent style={styles.text}>{extra}</TextContent>
        </View>
      ) : null}

      <ScrollView horizontal nestedScrollEnabled onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
        <View>
          <View style={[styles.row, styles.head, styles.line]}>
            {selectable ? (
              <CheckCell
                checked={selectionState === "all"}
                indeterminate={selectionState === "some"}
                disabled={rowStates.every((row) => row.disabled)}
                label={t("Table.Select.All")}
                onPress={toggleAll}
              />
            ) : null}
            {visible.map(renderHead)}
          </View>
          {config?.scroll ? (
            <ScrollView nestedScrollEnabled style={{ maxHeight: config.scroll.maxHeight }}>
              {body}
            </ScrollView>
          ) : (
            body
          )}
        </View>
      </ScrollView>

      {rows.length === 0 ? (
        <EmptyState
          title={t("Table.Body.NoData.Text")}
          description={t("Table.Body.NoData.Hint")}
          style={styles.empty}
        />
      ) : null}

      {pagination ? (
        <View style={styles.footer}>
          <Pagination
            currentPage={page}
            perPage={perPage}
            totalRecords={totalRecords}
            onChange={changePage}
            config={{ locale: config?.locale }}
          />
        </View>
      ) : null}
    </View>
  );
};

Table.displayName = "Table";
export default Table;
