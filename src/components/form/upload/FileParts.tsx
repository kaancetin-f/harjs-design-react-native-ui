import React from "react";
import { Image, Text, View } from "react-native";
import { iconSize } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import UploadEN from "../../../libs/core/application/locales/upload/en";
import UploadTR from "../../../libs/core/application/locales/upload/tr";
import { getFileInfo, getMimeType } from "../../../libs/infrastructure/shared/FILE";
import type { FileCategory, Icons, UploadFile, UploadProgressItem } from "../../../libs/infrastructure/types";
import Progress from "../../feedback/progress";
import { Icon } from "../../icons";
import Button from "../button/Button";
import { formatFileSize, getFileState } from "./helpers";
import type { FileError } from "./helpers";
import useStyles from "./styles";

/** Bir dosyayı gösteren parçaların ortak prop'ları. */
export type FileViewProps = {
  file: UploadFile;
  error?: FileError;
  progress?: UploadProgressItem;
  locale?: Intl.LocalesArgument;
};

export type FileActions = { onRemove: (file: UploadFile) => void; onPreview?: (file: UploadFile) => void };

const CATEGORY_ICON: Partial<Record<FileCategory, Icons>> = {
  image: "FileImage",
  document: "FileTypeDoc",
  spreadsheet: "FileTypeXls",
  presentation: "FileTypePptx",
  archive: "FileTypeZip",
  text: "FileTypeTxt",
  json: "FileTypeJson",
  xml: "FileCode",
  video: "FileVideo",
  audio: "FileAudio",
};
const TYPE_ICON: Record<string, Icons> = {
  "image/svg+xml": "FileSvg",
  "application/pdf": "FileTypePdf",
  "text/csv": "FileTypeCsv",
  "text/html": "FileTypeHtml",
};
const LABEL = {
  uploading: "Upload.Progress.Uploading",
  success: "Upload.Progress.Success",
  error: "Upload.Progress.Error",
} as const;
const BAR = { uploading: "primary", success: "green", error: "red" } as const;

/** SVG, React Native'in Image bileşeninde açılmaz. */
export const isPreviewable = (file: UploadFile) => {
  const type = getMimeType(file);
  return type.startsWith("image/") && type !== "image/svg+xml" && type !== "image/tiff";
};

export const FileIcon: React.FC<{ file: UploadFile; size: number }> = ({ file, size }) => {
  // variables
  const type = getMimeType(file);

  return <Icon icon={TYPE_ICON[type] ?? CATEGORY_ICON[getFileInfo(type).category] ?? "File"} size={size} />;
};

export const Thumb: React.FC<FileViewProps> = ({ file, error, progress }) => {
  // hooks
  const styles = useStyles();

  // variables
  const colors = styles.state[getFileState(progress?.status, error)];

  return (
    <View aria-hidden style={[styles.thumb, { backgroundColor: colors.thumb }]}>
      {isPreviewable(file) ? (
        <Image source={{ uri: file.uri }} alt="" resizeMode="cover" style={{ width: "100%", height: "100%" }} />
      ) : (
        <GraphicContext.Provider value={{ color: colors.icon, size: iconSize.lg }}>
          <FileIcon file={file} size={iconSize.lg} />
        </GraphicContext.Provider>
      )}
    </View>
  );
};

/** Ad, boyut, hata ve yükleme ilerlemesi. */
export const FileCopy: React.FC<FileViewProps> = ({ file, error, progress, locale }) => {
  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const t = useLocale(locale, UploadTR, UploadEN);

  // variables
  const meta = [
    file.size === undefined ? undefined : formatFileSize(file.size),
    getFileInfo(getMimeType(file)).readableType,
  ].filter(Boolean);
  const status = progress ? (progress.status ?? "uploading") : "ready";
  const percent = Math.min(100, Math.max(0, Math.round(progress?.percent ?? 0)));

  return (
    <>
      <Text numberOfLines={2} style={styles.name}>
        {file.name}
      </Text>
      <Text style={styles.meta}>{meta.join(" · ")}</Text>
      {error ? (
        <View accessibilityLiveRegion="polite" style={styles.error}>
          <Icon icon="ExclamationCircle" size={iconSize.sm} color={theme.color.iconDanger} />
          <Text style={styles.danger}>{t(error === "type" ? "Upload.Error.Type" : "Upload.Error.Size")}</Text>
        </View>
      ) : null}
      {status === "ready" ? null : (
        <View style={styles.progress}>
          <Text
            style={[
              styles.meta,
              status === "success" ? styles.success : undefined,
              status === "error" ? styles.danger : undefined,
            ]}
          >
            {t(LABEL[status], percent)}
          </Text>
          <Progress aria-hidden value={percent} color={BAR[status]} size="sm" />
        </View>
      )}
    </>
  );
};

export const FileButtons: React.FC<{ file: UploadFile; locale?: Intl.LocalesArgument } & FileActions> = ({
  file,
  locale,
  onRemove,
  onPreview,
}) => {
  // hooks
  const styles = useStyles();
  const t = useLocale(locale, UploadTR, UploadEN);

  return (
    <View style={styles.buttons}>
      {onPreview ? (
        <Button
          variant="borderless"
          color="gray"
          size="sm"
          shape="square"
          accessibilityLabel={t("Upload.Action.Preview", file.name)}
          icon={{ element: <Icon icon="Eye" size={iconSize.sm} /> }}
          onPress={() => onPreview(file)}
        />
      ) : null}
      <Button
        variant="borderless"
        color="red"
        size="sm"
        shape="square"
        accessibilityLabel={t("Upload.Action.Remove", file.name)}
        icon={{ element: <Icon icon="Trash" size={iconSize.sm} /> }}
        onPress={() => onRemove(file)}
      />
    </View>
  );
};

FileIcon.displayName = "Upload.FileIcon";
Thumb.displayName = "Upload.Thumb";
FileCopy.displayName = "Upload.FileCopy";
FileButtons.displayName = "Upload.FileButtons";
