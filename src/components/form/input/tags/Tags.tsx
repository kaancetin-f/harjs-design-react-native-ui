import React, { useImperativeHandle, useRef, useState } from "react";
import { AccessibilityInfo, Pressable, TextInput } from "react-native";
import type { TextInputInstance } from "react-native";
import type IProps from "./IProps";
import useControlled from "../../../../libs/core/application/hooks/useControlled";
import useLocale from "../../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../../libs/core/application/hooks/useTheme";
import InputEN from "../../../../libs/core/application/locales/input/en";
import InputTR from "../../../../libs/core/application/locales/input/tr";
import type { InputTagRejection, InputTagRejectReason } from "../../../../libs/infrastructure/types";
import Chip from "../../../data-display/chip";
import Action from "../Action";
import Field, { isRequired } from "../Field";
import { convertToUpperCase } from "../helpers";
import useStyles, { FIELD_SIZE } from "../styles";
import { addTags, getTagKeys, removeTag, splitTags, updateTag } from "./helpers";

const REJECTED = {
  max: "Input.Tags.Rejected.Max",
  duplicate: "Input.Tags.Rejected.Duplicate",
  invalid: "Input.Tags.Rejected.Invalid",
} as const satisfies Record<InputTagRejectReason, string>;

const Tags: React.FC<IProps> = ({
  ref,
  variant,
  color,
  border,
  size = "md",
  upperCase,
  validation,
  label,
  placeholder,
  required,
  disabled = false,
  readOnly = false,
  value,
  defaultValue = [],
  onChange,
  inputValue,
  defaultInputValue = "",
  onInputChange,
  max,
  maxLength,
  sanitize,
  validate,
  onReject,
  tag,
  config,
  onFocus,
  onBlur,
  onSubmitEditing,
  onKeyPress,
  style,
  ...attributes
}) => {
  // states
  const [focused, setFocused] = useState(false);
  const [editing, setEditing] = useState<{ index: number; text: string }>();

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const t = useLocale(config?.locale, InputTR, InputEN);
  const [tags, setTags] = useControlled(value, defaultValue, onChange);
  const [text, setText] = useControlled(inputValue, defaultInputValue, onInputChange);

  // variables
  const metrics = FIELD_SIZE[size];
  const locked = disabled || readOnly;
  const delimiter = config?.delimiter ?? ",";
  const filled = tags.length > 0 || text.length > 0;
  const rules = {
    max,
    maxLength,
    sanitize,
    validate,
    overflow: config?.overflow,
    duplicates: config?.duplicates,
  };
  const keys = getTagKeys(tags);

  // refs
  const _input = useRef<TextInputInstance>(null);
  useImperativeHandle(ref, () => _input.current as TextInputInstance);

  // methods
  const announce = (message: string) => AccessibilityInfo.announceForAccessibility(message);

  const reject = (rejections: InputTagRejection[]) => {
    rejections.forEach((rejection) => {
      announce(t(REJECTED[rejection.reason], rejection.value));
      onReject?.(rejection);
    });
  };

  const add = (candidates: string[]) => {
    const result = addTags(tags, candidates, rules);
    if (result.added.length > 0) {
      setTags(result.tags);
      announce(t("Input.Tags.Added", result.added.join(", ")));
    }
    reject(result.rejected);
    return result;
  };

  // Tek bir etiket reddedildiyse düzeltilebilmesi için metin alanda kalır
  const commit = (candidate: string) => setText(add([candidate]).rejected.length > 0 ? candidate : "");

  const remove = (index: number) => {
    setTags(removeTag(tags, index));
    announce(t("Input.Tags.Removed", tags[index]));
  };

  const clear = () => {
    setTags([]);
    setText("");
    announce(t("Input.Tags.Cleared"));
    _input.current?.focus();
  };

  const handleChange = (typed: string) => {
    const next = upperCase ? convertToUpperCase(typed) : typed;
    const parts = splitTags(next, delimiter);
    const pasted = next.length - text.length > 1;

    if (parts.length === 1 || (pasted && config?.paste === false)) setText(next);
    else if (parts.length === 2 && parts[1] === "") commit(parts[0]);
    else {
      // Metnin ortasına yazılan ayırıcıdan sonrası yazılmaya devam eder, yapıştırılanın tamamı eklenir
      const rest = pasted ? "" : parts[parts.length - 1];
      add(pasted ? parts : parts.slice(0, -1));
      setText(rest);
    }
  };

  const saveEdit = () => {
    if (!editing) return;
    const result = updateTag(tags, editing.index, editing.text, rules);
    setEditing(undefined);
    if (result.rejection) reject([result.rejection]);
    if (result.tags === tags) return;
    setTags(result.tags);
    announce(
      result.tags.length < tags.length
        ? t("Input.Tags.Removed", tags[editing.index])
        : t("Input.Tags.Updated", result.tags[editing.index]),
    );
  };

  // variables
  const mark = isRequired({ required, validation });
  const inputProps = {
    keyboardAppearance: theme.mode,
    selectionColor: theme.color.borderFocus,
  };

  return (
    <Field
      label={label}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      variant={variant}
      color={color}
      border={border}
      size={size}
      validation={validation}
      filled={filled}
      focused={focused || editing !== undefined}
      invalid={max !== undefined && tags.length > max}
      end={
        config?.clear !== false && filled && !locked ? (
          <Action icon="X" accessibilityLabel={t("Input.Tags.Clear")} onPress={clear} />
        ) : null
      }
      style={style}
    >
      <Pressable
        accessible={false}
        disabled={locked}
        onPress={() => _input.current?.focus()}
        style={[styles.tags, { paddingVertical: metrics.py }]}
      >
        {tags.map((item, index) => {
          if (editing?.index === index) {
            return (
              <TextInput
                key={keys[index]}
                {...inputProps}
                autoFocus
                accessibilityLabel={t("Input.Tags.Edit", item)}
                value={editing.text}
                onChangeText={(next) => setEditing({ index, text: upperCase ? convertToUpperCase(next) : next })}
                onBlur={saveEdit}
                style={[styles.value, metrics.text, styles.tagEdit]}
              />
            );
          }

          const appearance = typeof tag === "function" ? tag(item, index) : tag;
          return (
            <Pressable
              key={keys[index]}
              accessible={false}
              disabled={locked || !config?.editable}
              onPress={() => setEditing({ index, text: item })}
              style={disabled ? styles.faded : undefined}
            >
              <Chip
                variant="surface"
                color="gray"
                size={size === "xs" ? "xs" : size === "sm" ? "sm" : "md"}
                {...appearance}
                text={item}
                onDelete={locked ? undefined : () => remove(index)}
                config={{ delete: { label: t("Input.Tags.Delete", item) } }}
              />
            </Pressable>
          );
        })}
        {readOnly && tags.length > 0 ? null : (
          <TextInput
            accessibilityLabel={label ?? placeholder ?? t("Input.Tags.Label")}
            accessibilityState={{ disabled }}
            {...inputProps}
            {...attributes}
            ref={_input}
            editable={!locked}
            value={text}
            placeholder={tags.length > 0 ? undefined : !label && placeholder && mark ? `${placeholder} *` : placeholder}
            placeholderTextColor={disabled ? theme.color.textDisabled : theme.color.textTertiary}
            // Yazı varken gönder tuşu klavyeyi kapatmadan etiketi ekler
            submitBehavior={text ? "submit" : "blurAndSubmit"}
            onChangeText={handleChange}
            onSubmitEditing={(event) => {
              if (text) commit(text);
              onSubmitEditing?.(event);
            }}
            onKeyPress={(event) => {
              if (event.nativeEvent.key === "Backspace" && !text && tags.length > 0) remove(tags.length - 1);
              onKeyPress?.(event);
            }}
            onFocus={(event) => {
              setFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              if (config?.blur === "add" && text) commit(text);
              if (config?.blur === "clear") setText("");
              onBlur?.(event);
            }}
            style={[styles.input, metrics.text, styles.tagInput]}
          />
        )}
      </Pressable>
    </Field>
  );
};

Tags.displayName = "Input.Tags";
export default Tags;
