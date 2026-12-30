import React, { useState } from "react";
import { Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { iconSize } from "../../../assets/tokens/scale";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import PaginationEN from "../../../libs/core/application/locales/pagination/en";
import PaginationTR from "../../../libs/core/application/locales/pagination/tr";
import type { Icons } from "../../../libs/infrastructure/types";
import Button from "../../form/button";
import Input from "../../form/input";
import { Icon } from "../../icons";
import { clampPage, getPageSizeOptions, getPaginationRange, getRecordRange, optionFor, parsePageJump } from "./helpers";
import useStyles, { WIDE } from "./styles";

const Pagination: React.FC<IProps> = ({
  currentPage,
  defaultCurrent = 1,
  totalRecords,
  perPage = 10,
  showTotal = true,
  showQuickJumper = false,
  showFirstLast = true,
  loading = false,
  onChange,
  onLayout,
  config,
  style,
  ...attributes
}) => {
  // states
  const [width, setWidth] = useState(0);
  // Yazılmakta olan sayfa; boşken etkin sayfa görünür
  const [jump, setJump] = useState<string>();

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, PaginationTR, PaginationEN);
  const [current, setCurrent] = useControlled(currentPage, defaultCurrent);

  // variables
  const allLabel = t("Pagination.PerPage.All");
  const pageCount = Math.ceil(totalRecords / perPage);
  const active = clampPage(current, pageCount);
  const records = getRecordRange(active, perPage, totalRecords);
  const wide = width >= WIDE;

  // refs
  const _rootStyle: StyleProp<ViewStyle>[] = [styles.root];
  if (loading) _rootStyle.push(styles.loading);
  _rootStyle.push(style);

  // methods
  const change = (page: number, nextPerPage: number) => {
    setCurrent(page);
    onChange?.(page, nextPerPage);
  };

  const goTo = (page: number) => {
    if (!loading && page !== active && page >= 1 && page <= pageCount) change(page, perPage);
  };

  const submitJump = () => {
    const page = parsePageJump(jump ?? "", pageCount);
    setJump(undefined);
    if (page !== null) goTo(page);
  };

  const arrow = (icon: Icons, label: string, page: number, disabled: boolean) => (
    <Button
      variant="borderless"
      color="gray"
      size="md"
      shape="square"
      disabled={disabled || loading}
      accessibilityLabel={label}
      icon={{ element: <Icon icon={icon} size={iconSize.sm} /> }}
      onPress={() => goTo(page)}
    />
  );

  return (
    <View
      accessibilityLabel={t("Pagination.Label")}
      aria-busy={loading}
      {...attributes}
      onLayout={(event) => {
        setWidth(event.nativeEvent.layout.width);
        onLayout?.(event);
      }}
      pointerEvents={loading ? "none" : attributes.pointerEvents}
      style={_rootStyle}
    >
      <View style={styles.group}>
        {wide ? <Text style={styles.text}>{t("Pagination.PerPage")}</Text> : null}
        <Button.Action
          title={optionFor(perPage, allLabel, totalRecords).text}
          variant="borderless"
          size="sm"
          _icon={{ element: <Icon icon="ChevronDown" size={iconSize.sm} />, position: "end" }}
          accessibilityLabel={`${t("Pagination.PerPage")}: ${optionFor(perPage, allLabel, totalRecords).text}`}
        >
          {getPageSizeOptions(perPage, allLabel, totalRecords).map((option) => (
            <Button
              key={option.value}
              accessibilityState={{ selected: option.value === perPage }}
              icon={option.value === perPage ? { element: <Icon icon="Check" />, position: "end" } : undefined}
              onPress={() => {
                if (option.value !== perPage) change(1, Number(option.value));
              }}
            >
              {option.text}
            </Button>
          ))}
        </Button.Action>
        {showTotal ? (
          <Text style={styles.text}>
            {totalRecords === 0
              ? t("Pagination.NoResults")
              : t("Pagination.Total", records.start, records.end, totalRecords)}
          </Text>
        ) : null}
      </View>

      {pageCount > 1 ? (
        <View style={styles.group}>
          {showFirstLast && wide ? arrow("CaretDoubleLeft", t("Pagination.First"), 1, active === 1) : null}
          {arrow("CaretLeft", t("Pagination.Previous"), active - 1, active === 1)}
          {wide ? (
            getPaginationRange(active, pageCount).map((token, index) =>
              token === "ellipsis" ? (
                <Text key={`ellipsis-${index}`} aria-hidden style={styles.text}>
                  …
                </Text>
              ) : (
                <Button
                  key={token}
                  variant={token === active ? "filled" : "borderless"}
                  color={token === active ? "primary" : "gray"}
                  accessibilityLabel={t(token === active ? "Pagination.Page.Current" : "Pagination.Page", token)}
                  accessibilityState={{ selected: token === active }}
                  onPress={() => goTo(token)}
                  style={styles.page}
                >
                  {String(token)}
                </Button>
              ),
            )
          ) : (
            <Text
              accessibilityLabel={t("Pagination.Page.Current", active)}
              accessibilityLiveRegion="polite"
              style={styles.status}
            >
              {`${active} / ${pageCount}`}
            </Text>
          )}
          {arrow("CaretRight", t("Pagination.Next"), active + 1, active === pageCount)}
          {showFirstLast && wide
            ? arrow("CaretDoubleRight", t("Pagination.Last"), pageCount, active === pageCount)
            : null}
        </View>
      ) : null}

      {showQuickJumper && pageCount > 1 ? (
        <View style={styles.group}>
          <Text style={styles.text}>{t("Pagination.GoTo")}</Text>
          <Input
            size="sm"
            type="number"
            returnKeyType="go"
            accessibilityLabel={t("Pagination.GoTo")}
            value={jump ?? String(active)}
            onChangeText={setJump}
            onSubmitEditing={submitJump}
            onBlur={submitJump}
            style={styles.jump}
          />
          <Text style={styles.text}>{t("Pagination.GoTo.Of", pageCount)}</Text>
        </View>
      ) : null}
    </View>
  );
};

Pagination.displayName = "Pagination";
export default Pagination;
