import React, { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { iconSize } from "../../../assets/tokens/scale";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import UploadEN from "../../../libs/core/application/locales/upload/en";
import UploadTR from "../../../libs/core/application/locales/upload/tr";
import { Icon } from "../../icons";
import { FileButtons, FileCopy, FileIcon, isPreviewable, Thumb } from "./FileParts";
import type { FileActions, FileViewProps } from "./FileParts";
import useStyles, { PREVIEW_HEIGHT } from "./styles";

type GalleryProps = {
  items: FileViewProps[];
  /** Verilirse şeridin sonunda dosya ekleme kutusu görünür. */
  onAdd?: () => void;
  locale?: Intl.LocalesArgument;
} & FileActions;

/** Dropzone'da dosya seçildikten sonra: seçili dosyanın önizlemesi ve altında dosya şeridi. */
const Gallery: React.FC<GalleryProps> = ({ items, onAdd, locale, ...actions }) => {
  // states
  const [selectedName, setSelectedName] = useState<string>();

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const t = useLocale(locale, UploadTR, UploadEN);

  // variables
  const selected = items.find((item) => item.file.name === selectedName) ?? items[0];
  const { file } = selected;

  return (
    <View style={styles.gallery}>
      <View style={styles.preview}>
        {isPreviewable(file) ? (
          <Image
            source={{ uri: file.uri }}
            alt={file.name}
            resizeMode="cover"
            style={{ width: "100%", height: PREVIEW_HEIGHT }}
          />
        ) : (
          <View style={styles.fallback}>
            <FileIcon file={file} size={iconSize.xl} />
            <Text style={styles.meta}>{t("Upload.NoPreview")}</Text>
          </View>
        )}
        <View style={styles.info}>
          <FileCopy {...selected} />
        </View>
        <View style={styles.previewButtons}>
          <FileButtons file={file} locale={locale} {...actions} />
        </View>
      </View>
      {items.length > 1 || onAdd ? (
        <ScrollView
          horizontal
          accessibilityLabel={t("Upload.Files", items.length)}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.strip}
        >
          {items.map((item) => (
            <Pressable
              key={item.file.name}
              accessibilityRole="button"
              accessibilityLabel={item.file.name}
              accessibilityState={{ selected: item === selected }}
              onPress={() => setSelectedName(item.file.name)}
              style={[styles.stripItem, item === selected ? styles.stripSelected : undefined]}
            >
              <Thumb {...item} />
            </Pressable>
          ))}
          {onAdd ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t("Upload.Dropzone.Choose")}
              onPress={onAdd}
              style={({ pressed }) => [styles.stripItem, styles.add, pressed ? styles.dropzonePressed : undefined]}
            >
              <Icon icon="Add" size={iconSize.md} color={theme.color.iconSecondary} />
            </Pressable>
          ) : null}
        </ScrollView>
      ) : null}
    </View>
  );
};

Gallery.displayName = "Upload.Gallery";
export default Gallery;
