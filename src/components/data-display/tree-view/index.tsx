import React, { useEffect, useMemo, useRef, useState } from "react";
import { View } from "react-native";
import type Props from "./Props";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import TreeViewEN from "../../../libs/core/application/locales/tree-view/en";
import TreeViewTR from "../../../libs/core/application/locales/tree-view/tr";
import { getDefaultSearchText, normalizeText } from "../../../libs/infrastructure/shared/SEARCH";
import TextContent, { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import Button from "../../form/button/Button";
import SearchField from "../../form/search-field";
import {
  buildTree,
  collectLeaves,
  flattenNodes,
  flattenRows,
  getCheckedLeaves,
  getExpandableKeys,
  searchTree,
  summarizeTree,
  toggleChecked,
  toggleKeys,
} from "./helpers";
import type { TreeViewKey, TreeViewNode, TreeViewRow } from "./helpers";
import Row from "./Row";
import useStyles, { TREE_SIZE } from "./styles";

const EMPTY_KEYS: ReadonlySet<TreeViewKey> = new Set();

const toKeys = (value: TreeViewKey | TreeViewKey[] | null | undefined): TreeViewKey[] =>
  Array.isArray(value) ? value : value === null || value === undefined ? [] : [value];

const TreeView = <T extends object>(props: Props<T>) => {
  const {
    data,
    itemKey,
    renderItem,
    variant = "surface",
    color = "primary",
    border = { radius: "6" },
    size = "md",
    multiple = false,
    value,
    defaultValue,
    // Çağrısı tekli/çoklu ayrımı için props üzerinden yapılır; burada yalnız View'a geçmesi engellenir
    onChange: ignoredOnChange,
    expanded,
    defaultExpanded = false,
    onExpand,
    itemLazy,
    loadItems,
    itemDisabled,
    searchText,
    disabled = false,
    config,
    style,
    ...attributes
  } = props;

  // refs
  const _loading = useRef(new Set<TreeViewKey>());

  // states
  // Açılışta görünen satırlar animasyonsuz gelir
  const [ready, setReady] = useState(false);
  // states -> Search; aramada çevrilen gruplar ayrı tutulur ki arama bitince eski görünüm dönsün
  const [search, setSearch] = useState("");
  const [searchToggled, setSearchToggled] = useState(EMPTY_KEYS);
  // states -> Lazy
  const [loaded, setLoaded] = useState<ReadonlyMap<TreeViewKey, T[]>>(new Map());
  const [status, setStatus] = useState<ReadonlyMap<TreeViewKey, "loading" | "error">>(new Map());

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, TreeViewTR, TreeViewEN);
  const tree = useMemo(
    () =>
      buildTree(data, {
        getKey: itemKey,
        isDisabled: itemDisabled,
        isLazy: loadItems ? itemLazy : undefined,
        loaded,
      }),
    [data, itemKey, itemDisabled, itemLazy, loadItems, loaded],
  );
  const [selectedKeys, setSelectedKeys] = useControlled<TreeViewKey[]>(
    value === undefined ? undefined : toKeys(value),
    toKeys(defaultValue),
  );
  const [openKeys, setOpenKeys] = useControlled<TreeViewKey[]>(
    expanded,
    Array.isArray(defaultExpanded) ? defaultExpanded : defaultExpanded ? getExpandableKeys(tree) : [],
    onExpand,
  );

  // variables
  const checkbox = multiple && Boolean(config?.checkbox);
  const texts = config?.texts;
  const locale = String(config?.locale ?? "tr");
  const metrics = TREE_SIZE[size];
  const textOf = (node: TreeViewNode<T>) =>
    searchText?.(node.item) ?? (getDefaultSearchText(node.item, node.key) || String(node.key));

  const needle = config?.search ? normalizeText(search.trim(), locale) : "";
  const searching = needle.length > 0;
  const result = searching
    ? searchTree(tree, (node) => normalizeText(textOf(node), locale).includes(needle))
    : { nodes: tree, opened: EMPTY_KEYS };

  const selected = new Set(selectedKeys);
  const summaries = summarizeTree(result.nodes, checkbox ? getCheckedLeaves(tree, selected) : selected);
  const openSet = new Set(openKeys);
  const isExpanded = (key: TreeViewKey) =>
    searching ? result.opened.has(key) !== searchToggled.has(key) : openSet.has(key);
  const rows = flattenRows(result.nodes, isExpanded);
  const expandable = getExpandableKeys(result.nodes);
  const allExpanded = expandable.length > 0 && expandable.every(isExpanded);
  const hasGroup = result.nodes.some((root) => root.group);
  const indent = config?.indent ?? true;
  const searchLabel = texts?.search ?? t("TreeView.Search");

  // methods
  const commit = (next: TreeViewKey[]) => {
    setSelectedKeys(next);

    const items = new Map(flattenNodes(tree).map((node) => [node.key, node.item]));
    if (props.multiple) {
      props.onChange?.(
        next,
        next.flatMap((key) => items.get(key) ?? []),
      );
      return;
    }

    const item = items.get(next[0]);
    if (item) props.onChange?.(next[0], item);
  };

  const clearStatus = (key: TreeViewKey) =>
    setStatus((previous) => {
      const next = new Map(previous);
      next.delete(key);
      return next;
    });

  const handleSelect = (node: TreeViewNode<T>) => {
    if (checkbox) commit(toggleChecked(tree, selected, node));
    else if (multiple) commit(toggleKeys(selectedKeys, [node.key]));
    else if (!selected.has(node.key)) commit([node.key]);
  };

  const handleExpand = (node: TreeViewNode<T>) => {
    // Hatayla kalan grup kapatılıp açıldığında yeniden yüklenir
    if (status.get(node.key) === "error") clearStatus(node.key);

    if (searching) setSearchToggled((previous) => new Set(toggleKeys(previous, [node.key])));
    else setOpenKeys(toggleKeys(openKeys, [node.key]));
  };

  const handleExpandAll = () => {
    if (searching) {
      setSearchToggled(new Set(expandable.filter((key) => result.opened.has(key) === allExpanded)));
      return;
    }

    const others = openKeys.filter((key) => !expandable.includes(key));
    setOpenKeys(allExpanded ? others : [...others, ...expandable]);
  };

  const handleSearch = (text: string) => {
    setSearch(text);
    setSearchToggled(EMPTY_KEYS);
  };

  const handleLoad = async (node: TreeViewNode<T>) => {
    if (!loadItems || _loading.current.has(node.key)) return;

    _loading.current.add(node.key);
    setStatus((previous) => new Map(previous).set(node.key, "loading"));

    try {
      const items = await loadItems(node.item);
      setLoaded((previous) => new Map(previous).set(node.key, items));
      clearStatus(node.key);
    } catch {
      setStatus((previous) => new Map(previous).set(node.key, "error"));
    } finally {
      _loading.current.delete(node.key);
    }
  };

  const renderMessage = ({ node, level }: TreeViewRow<T>, failed: boolean) => (
    <View
      accessibilityLiveRegion="polite"
      style={[
        styles.message,
        {
          paddingVertical: metrics.py,
          paddingEnd: metrics.px,
          // Bir alt seviyedeki satırların metniyle hizalanır
          paddingStart: metrics.px + ((indent ? level + 1 : 0) + 1) * metrics.step + metrics.gap,
        },
      ]}
    >
      <TextContent style={[styles[size], failed ? styles.danger : styles.secondary]}>
        {failed ? (texts?.loadError ?? t("TreeView.Load.Error")) : (texts?.groupEmpty ?? t("TreeView.Group.Empty"))}
      </TextContent>
      {failed ? (
        <Button variant="borderless" color="red" size="xs" onPress={() => clearStatus(node.key)}>
          {texts?.retry ?? t("TreeView.Load.Retry")}
        </Button>
      ) : null}
    </View>
  );

  const renderRow = (row: TreeViewRow<T>) => {
    const { node, level, index } = row;
    const { key, group } = node;
    const loading = status.get(key) === "loading";
    const failed = status.get(key) === "error";
    // Yüklenmemiş grup, alt öğeleri (ya da hata mesajı) gelene kadar kapalı görünür
    const open = row.expanded && (!node.lazy || failed);
    const summary = summaries.get(key);
    const isSelected = checkbox ? summary?.state === "all" : selected.has(key);
    const indeterminate = checkbox && summary?.state === "some";
    const expands = group && (multiple || checkbox) && config?.expandOn !== "icon";
    // Kilitli olmayan ucu kalmayan grubun kutusu da değiştirilemez
    const isDisabled = disabled || node.disabled || (checkbox && collectLeaves([node]).every((leaf) => leaf.disabled));

    return (
      <React.Fragment key={key}>
        <Row
          level={indent ? level : 0}
          group={group}
          open={open}
          loading={loading}
          disabled={isDisabled}
          selected={isSelected}
          indeterminate={indeterminate}
          checkbox={checkbox}
          expands={expands}
          hasGroup={hasGroup}
          guide={indent && (config?.guide ?? true)}
          animated={ready && (config?.animation ?? true)}
          filled={variant === "filled"}
          size={size}
          color={color}
          corner={border.radius}
          icons={config?.icons}
          labels={{ item: textOf(node), expander: t(open ? "TreeView.Collapse" : "TreeView.Expand", textOf(node)) }}
          onExpand={() => handleExpand(node)}
          onSelect={() => {
            handleSelect(node);
            // Tekli seçimde gruba dokunmak onu hem seçer hem açar
            if (group && !multiple && config?.expandOn !== "icon") handleExpand(node);
          }}
        >
          {renderItem(node.item, {
            index,
            level,
            group,
            expanded: open,
            loading,
            disabled: isDisabled,
            selected: isSelected,
            indeterminate,
            selectedCount: summary?.selected ?? 0,
            totalCount: summary?.total ?? 0,
            parents: node.parents,
          })}
        </Row>
        {open && (failed || node.children.length === 0) ? renderMessage(row, failed) : null}
      </React.Fragment>
    );
  };

  // useEffects
  useEffect(() => setReady(true), []);

  // Açık olup alt öğeleri henüz gelmemiş grupları yükler; controlled `expanded` ve `defaultExpanded` ile
  // açılanlar da buradan geçer. Her render'da bakılır, süren ve hatalı yüklemeler `status` ile elenir.
  useEffect(() => {
    rows
      .filter((row) => row.expanded && row.node.lazy && !status.has(row.node.key))
      .forEach((row) => void handleLoad(row.node));
  });

  return (
    <View {...attributes} style={[styles.root, style]}>
      {hasContent(config?.title) || config?.expandAll ? (
        <View style={styles.header}>
          <View style={styles.title}>
            <TextContent accessibilityRole="header" style={styles.titleText}>
              {config?.title}
            </TextContent>
          </View>
          {config?.expandAll ? (
            <Button
              variant="borderless"
              color="gray"
              size="sm"
              border={{ radius: "8" }}
              {...(typeof config.expandAll === "object" ? config.expandAll : {})}
              disabled={expandable.length === 0}
              onPress={handleExpandAll}
            >
              {allExpanded
                ? (texts?.collapseAll ?? t("TreeView.CollapseAll"))
                : (texts?.expandAll ?? t("TreeView.ExpandAll"))}
            </Button>
          ) : null}
        </View>
      ) : null}

      {config?.search ? (
        <SearchField
          size="sm"
          value={search}
          onChange={handleSearch}
          placeholder={searchLabel}
          icon={config.icons?.search}
          disabled={disabled}
          config={{ locale: config.locale }}
        />
      ) : null}

      {rows.length > 0 ? (
        <View accessibilityRole="list" accessibilityLabel={t("TreeView.Label")} style={styles.tree}>
          {rows.map(renderRow)}
        </View>
      ) : (
        <View style={styles.empty}>
          <TextContent style={[styles[size], styles.secondary]}>
            {searching && tree.length > 0
              ? (texts?.noResults ?? t("TreeView.NoResults"))
              : (texts?.empty ?? t("TreeView.Empty"))}
          </TextContent>
        </View>
      )}
    </View>
  );
};

TreeView.displayName = "TreeView";
export default TreeView;
