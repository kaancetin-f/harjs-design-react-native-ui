import React, { useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type Props from "./Props";
import { iconSize } from "../../../assets/tokens/scale";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import UploadEN from "../../../libs/core/application/locales/upload/en";
import UploadTR from "../../../libs/core/application/locales/upload/tr";
import { getMimeType } from "../../../libs/infrastructure/shared/FILE";
import ValidationText from "../../../libs/infrastructure/shared/ValidationText";
import type { UploadFile, UploadProgress, UploadProgressItem } from "../../../libs/infrastructure/types";
import { Icon } from "../../icons";
import Button from "../button/Button";
import type { FileViewProps } from "./FileParts";
import Gallery from "./Gallery";
import { getFileError, getTypeLabel, mergeFiles } from "./helpers";
import List from "./List";
import useStyles from "./styles";

const Upload: React.FC<Props> = ({
  text,
  files,
  onChange,
  onPick,
  allowedTypes,
  maxSize,
  type = "list",
  direction = type === "grid" ? "row" : "column",
  size,
  color = "primary",
  fullWidth,
  multiple = false,
  progress,
  onRequest,
  onPreview,
  disabled = false,
  validation,
  config,
  style,
  ...attributes
}) => {
  // states
  const [requests, setRequests] = useState<UploadProgress>({});
  const [pickFailed, setPickFailed] = useState(false);

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const t = useLocale(config?.locale, UploadTR, UploadEN);

  // variables
  const invalid = Boolean(validation?.text);
  const help = [allowedTypes?.map(getTypeLabel).join(", "), maxSize ? t("Upload.Dropzone.MaxSize", maxSize) : undefined]
    .filter(Boolean)
    .join(" · ");
  const errorOf = (file: UploadFile) => getFileError(file, { allowedTypes, maxSize });
  const items: FileViewProps[] = files.map((file) => ({
    file,
    error: errorOf(file),
    progress: progress?.[file.name] ?? requests[file.name],
    locale: config?.locale,
  }));

  // refs
  // Seçici açıkken liste değişebilir; dönen dosyalar en güncel listeye eklenir
  const _files = useRef(files);
  _files.current = files;
  const _picking = useRef(false);

  const _rootStyle: StyleProp<ViewStyle>[] = [styles.root];
  if (disabled) _rootStyle.push(styles.disabled);
  _rootStyle.push(style);

  // methods
  const emit = (next: UploadFile[]) => {
    const formData = new FormData();
    const valid = next.filter((file) => !errorOf(file));
    // React Native, FormData içinde dosyayı { uri, name, type } olarak bekler
    valid.forEach(({ uri, name, ...file }) =>
      formData.append("file", { uri, name, type: getMimeType({ name, ...file }) } as unknown as Blob),
    );
    onChange(formData, next, valid.length < next.length);
  };

  const track = (file: UploadFile, update: (previous?: UploadProgressItem) => UploadProgressItem | undefined) =>
    setRequests((previous) => {
      const { [file.name]: current, ...rest } = previous;
      const next = update(current);
      return next ? { ...rest, [file.name]: next } : rest;
    });

  const request = async (file: UploadFile) => {
    // Silinen dosyadan sonradan gelen bildirimler yok sayılır
    const report = (percent: number | undefined, status: UploadProgressItem["status"]) =>
      track(file, (previous) => previous && { percent: percent ?? previous.percent, status });
    track(file, () => ({ percent: 0, status: "uploading" }));

    try {
      await onRequest?.({
        file,
        onProgress: (percent) => report(percent, "uploading"),
        onSuccess: () => report(100, "success"),
        onError: () => report(undefined, "error"),
      });
    } catch {
      report(undefined, "error");
    }
  };

  const pick = async () => {
    // Seçici açılırken ikinci dokunma ikinci bir pencere açmaz
    if (_picking.current) return;
    _picking.current = true;
    setPickFailed(false);
    try {
      const result = await onPick();
      const picked = result ? (Array.isArray(result) ? result : [result]) : [];
      if (picked.length === 0) return;

      const current = _files.current;
      const next = mergeFiles(current, picked, multiple);
      const added = next.filter((file) => !current.includes(file));
      if (added.length === 0) return;

      if (!multiple) setRequests({});
      emit(next);
      if (onRequest) added.filter((file) => !errorOf(file)).forEach((file) => void request(file));
    } catch {
      // Seçici açılamadı ya da izin verilmedi
      setPickFailed(true);
    } finally {
      _picking.current = false;
    }
  };

  const remove = (file: UploadFile) => {
    track(file, () => undefined);
    emit(files.filter((item) => item.name !== file.name));
  };

  // variables
  const actions = { onRemove: remove, onPreview };

  return (
    <View {...attributes} pointerEvents={disabled ? "none" : attributes.pointerEvents} style={_rootStyle}>
      {type === "dropzone" ? (
        items.length > 0 ? (
          <Gallery
            items={items}
            onAdd={multiple ? () => void pick() : undefined}
            locale={config?.locale}
            {...actions}
          />
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={text}
            accessibilityHint={help || undefined}
            accessibilityState={{ disabled }}
            disabled={disabled}
            onPress={() => void pick()}
            style={({ pressed }) => [
              styles.dropzone,
              pressed ? styles.dropzonePressed : undefined,
              invalid ? styles.dropzoneInvalid : undefined,
            ]}
          >
            <Icon icon="Upload" size={iconSize.xl} color={theme.color.iconSecondary} />
            <View style={styles.dropzoneCopy}>
              <Text style={[styles.name, styles.center]}>{text}</Text>
              <Text style={styles.choose}>{t("Upload.Dropzone.Choose")}</Text>
              {help ? <Text style={[styles.meta, styles.center]}>{help}</Text> : null}
            </View>
          </Pressable>
        )
      ) : (
        <>
          <Button
            variant="outlined"
            color={invalid ? "red" : color}
            size={size}
            fullWidth={fullWidth}
            disabled={disabled}
            icon={{ element: <Icon icon="Upload" /> }}
            onPress={() => void pick()}
          >
            {text}
          </Button>
          {items.length > 0 ? <List type={type} direction={direction} items={items} {...actions} /> : null}
        </>
      )}
      <ValidationText text={validation?.text ?? (pickFailed ? t("Upload.Error.Pick") : undefined)} />
    </View>
  );
};

Upload.displayName = "Upload";
export default Upload;
