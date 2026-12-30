import React, { useState } from "react";
import { FlatList, Text, View } from "react-native";
import type { StyleProp, TextStyle } from "react-native";
import type Props from "./Props";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import SelectEN from "../../../libs/core/application/locales/select/en";
import SelectTR from "../../../libs/core/application/locales/select/tr";
import type { Option } from "../../../libs/infrastructure/types";
import Chip from "../../data-display/chip";
import Drawer from "../../feedback/drawer";
import { Icon } from "../../icons";
import Button from "../button/Button";
import Action from "../input/Action";
import Field from "../input/Field";
import { FIELD_SIZE } from "../input/styles";
import SearchField from "../search-field";
import { canCreate, filterOptions, isSame, isSelected, toggleAll, toggleOption } from "./helpers";
import OptionRow from "./OptionRow";
import useStyles from "./styles";

const Select: React.FC<Props> = ({
  ref,
  options,
  multiple,
  value,
  defaultValue,
  onChange,
  status,
  selectionCount,
  onSearch,
  onCreate,
  readOnly = false,
  renderOption,
  label,
  placeholder,
  required,
  disabled = false,
  variant,
  color,
  border,
  size = "md",
  validation,
  config,
  style,
  ...attributes
}) => {
  // states
  const [open, setOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, SelectTR, SelectEN);
  // Union içeride tek biçime, seçili seçeneklerin dizisine indirilir
  const toList = (selection: Option | Option[] | undefined) =>
    selection === undefined ? undefined : Array.isArray(selection) ? selection : [selection];
  // Tekli seçimde value={undefined} "seçim yok" demektir; onChange verildiyse bileşen controlled sayılır
  const isControlled = value !== undefined || (onChange !== undefined && defaultValue === undefined);
  const [selected, setSelected] = useControlled<Option[]>(
    isControlled ? (toList(value) ?? []) : undefined,
    toList(defaultValue) ?? [],
    (next) => {
      if (multiple) (onChange as ((next: Option[]) => void) | undefined)?.(next);
      else (onChange as ((next: Option | undefined) => void) | undefined)?.(next[0]);
    },
  );

  // variables
  const metrics = FIELD_SIZE[size];
  const visible = onSearch ? options : filterOptions(options, searchText);
  const creatable = onCreate !== undefined && canCreate(options, searchText);
  const allSelected = visible.length > 0 && visible.every((option) => isSelected(selected, option));
  const text = multiple
    ? t("Select.SelectionCount.Text", selected.length)
    : (selected[0]?.text ?? "");
  const summary = selected.map((option) => option.text).join(", ");
  const showChips = multiple && !selectionCount && selected.length > 0;
  const clearable = config?.clear === true && selected.length > 0 && !disabled && !readOnly;
  const hidesError = config?.validation?.text === "hidden";

  // methods
  const search = (next: string) => {
    setSearchText(next);
    onSearch?.(next);
  };

  const close = () => {
    setOpen(false);
    if (searchText) search("");
  };

  const choose = (option: Option) => {
    if (multiple) {
      setSelected(toggleOption(selected, option));
      return;
    }
    if (!selected[0] || !isSame(selected[0], option)) setSelected([option]);
    close();
  };

  const create = () => {
    onCreate?.({ value: "", text: searchText.trim() });
    search("");
  };

  const clear = () => setSelected([]);

  // refs
  const _valueStyle: StyleProp<TextStyle>[] = [styles.value, metrics.text];
  if (selected.length === 0) _valueStyle.push(styles.placeholder);
  if (disabled) _valueStyle.push(styles.disabledText);

  return (
    <>
      <Field
        label={label}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        variant={variant}
        color={color}
        border={border}
        size={size}
        validation={hidesError ? undefined : validation}
        invalid={hidesError && Boolean(validation?.text)}
        filled={selected.length > 0}
        focused={open}
        press={{
          accessibilityRole: "combobox",
          accessibilityLabel: label ?? placeholder,
          accessibilityValue: { text: summary },
          accessibilityState: { expanded: open, disabled },
          // Alan tek öğe olarak okunur; içindeki temizle düğmesine ekran okuyucu bu eylemle ulaşır
          accessibilityActions: clearable ? [{ name: "clear", label: t("Select.Clear.Text") }] : undefined,
          onAccessibilityAction: ({ nativeEvent }) => {
            if (nativeEvent.actionName === "clear") clear();
          },
          ...attributes,
          ref,
          onPress: () => {
            if (!readOnly) setOpen(true);
          },
        }}
        end={
          <>
            {clearable ? <Action icon="X" accessibilityLabel={t("Select.Clear.Text")} onPress={clear} /> : null}
            {readOnly ? null : <Icon icon="ChevronDown" size={metrics.icon} />}
          </>
        }
        style={style}
      >
        {showChips ? (
          <View style={[styles.chips, { paddingVertical: metrics.py }]}>
            {selected.map((option) => (
              <Chip
                key={`${option.value}-${option.text}`}
                variant={status?.selected?.variant ?? "surface"}
                color={status?.selected?.color ?? "gray"}
                size={status?.selected?.size ?? (size === "xs" ? "xs" : size === "sm" ? "sm" : "md")}
                text={option.text}
                onDelete={disabled || readOnly ? undefined : () => setSelected(toggleOption(selected, option))}
              />
            ))}
          </View>
        ) : (
          <Text numberOfLines={1} style={_valueStyle}>
            {selected.length > 0 ? text : `${placeholder ?? ""}${!label && placeholder && (required || validation) ? " *" : ""}`}
          </Text>
        )}
      </Field>

      <Drawer
        placement="bottom"
        title={label ?? placeholder}
        open={{ get: open, set: () => close() }}
        config={{ freeContent: true, locale: config?.locale }}
      >
        {config?.search === false ? null : (
          <SearchField
            size="sm"
            placeholder={t("Select.Search.Placeholder")}
            value={searchText}
            onChange={search}
            config={{ locale: config?.locale }}
            style={styles.search}
          />
        )}
        {multiple && visible.length > 0 ? (
          <View style={styles.selectAll}>
            <OptionRow multiple selected={allSelected} onPress={() => setSelected(toggleAll(selected, visible))}>
              {t(allSelected ? "Select.ClearAll.Text" : "Select.SelectAll.Text")}
            </OptionRow>
          </View>
        ) : null}
        <FlatList
          data={visible}
          keyExtractor={(option) => `${option.value}-${option.text}`}
          keyboardShouldPersistTaps="handled"
          extraData={selected}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            creatable ? (
              <OptionRow selected={false} onPress={create}>
                <Icon icon="Add" />
                {searchText.trim()}
              </OptionRow>
            ) : undefined
          }
          ListEmptyComponent={
            creatable ? undefined : (
              <View style={styles.empty}>
                <Text style={styles.emptyText}>{t("Select.Empty.Text")}</Text>
              </View>
            )
          }
          renderItem={({ item }) => {
            const chosen = isSelected(selected, item);
            return (
              <OptionRow multiple={multiple} selected={chosen} onPress={() => choose(item)}>
                {renderOption ? renderOption(item, chosen) : item.text}
              </OptionRow>
            );
          }}
        />
        {multiple ? (
          <View style={styles.footer}>
            <Button fullWidth size="lg" onPress={close}>
              {t("Select.Done.Text")}
            </Button>
          </View>
        ) : null}
      </Drawer>
    </>
  );
};

Select.displayName = "Select";
export default Select;
