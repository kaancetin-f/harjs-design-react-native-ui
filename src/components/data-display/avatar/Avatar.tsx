import React, { useEffect, useState } from "react";
import { Image, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { radius } from "../../../assets/tokens/primitives";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import AvatarEN from "../../../libs/core/application/locales/avatar/en";
import AvatarTR from "../../../libs/core/application/locales/avatar/tr";
import { toImageSource } from "../../../libs/infrastructure/shared/IMAGE";
import { Icon } from "../../icons";
import { getInitials } from "./helpers";
import useStyles, { AVATAR_SIZE } from "./styles";

const Avatar: React.FC<IProps> = ({
  src,
  name,
  initials,
  size = "md",
  color = "gray",
  status,
  config,
  style,
  ...attributes
}) => {
  // states
  const [failed, setFailed] = useState(false);

  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, AvatarTR, AvatarEN);

  // variables
  const metrics = AVATAR_SIZE[size];
  const text = initials ?? getInitials(name, String(config?.locale ?? "tr"));
  const photo = Boolean(src) && !failed;
  const statusLabel = status ? t(`Avatar.Status.${status}`) : undefined;
  const label = [name ?? text, statusLabel].filter(Boolean).join(", ");

  // refs
  const _avatarStyle: StyleProp<ViewStyle>[] = [
    styles.root,
    { width: metrics.box, height: metrics.box },
    styles[photo ? "gray" : color],
  ];
  if (!photo && color === "gray") _avatarStyle.push(styles.bordered);
  _avatarStyle.push(style);

  // useEffects
  // Yeni görsel gelince önceki yükleme hatasını sıfırla
  useEffect(() => setFailed(false), [src]);

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label || undefined}
      {...attributes}
      style={_avatarStyle}
    >
      {photo && src ? (
        <Image
          source={toImageSource(src)}
          resizeMode="cover"
          onError={() => setFailed(true)}
          style={{ width: "100%", height: "100%", borderRadius: radius.full }}
        />
      ) : text ? (
        <Text allowFontScaling={false} numberOfLines={1} style={[styles[size], { color: styles.colors[color].text }]}>
          {text}
        </Text>
      ) : (
        <Icon icon="User" size={metrics.icon} color={styles.colors[color].icon} />
      )}
      {status ? (
        <View
          style={[
            styles.status,
            {
              right: photo || color !== "gray" ? 0 : -(styles.bordered.borderWidth as number),
              bottom: photo || color !== "gray" ? 0 : -(styles.bordered.borderWidth as number),
              width: metrics.status,
              height: metrics.status,
              backgroundColor: styles.statusColor[status],
            },
          ]}
        />
      ) : null}
    </View>
  );
};

Avatar.displayName = "Avatar";
export default Avatar;
