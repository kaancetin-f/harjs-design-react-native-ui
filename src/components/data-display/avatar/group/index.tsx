import React from "react";
import type { ReactElement } from "react";
import { View } from "react-native";
import type IAvatarProps from "../IProps";
import type IProps from "./IProps";
import useLocale from "../../../../libs/core/application/hooks/useLocale";
import AvatarEN from "../../../../libs/core/application/locales/avatar/en";
import AvatarTR from "../../../../libs/core/application/locales/avatar/tr";
import Avatar from "../Avatar";
import { formatCount, splitAvatars } from "../helpers";
import useStyles, { AVATAR_SIZE } from "../styles";

const AvatarGroup: React.FC<IProps> = ({ children, size = "md", max, config, style, ...attributes }) => {
  // hooks
  const styles = useStyles();
  const t = useLocale(config?.locale, AvatarTR, AvatarEN);

  // variables
  const avatars = React.Children.toArray(children).filter((child): child is ReactElement<IAvatarProps> =>
    React.isValidElement(child),
  );
  const { visible, overflow } = splitAvatars(avatars.length, max);
  const overlap = { marginLeft: -AVATAR_SIZE[size].overlap };

  return (
    <View role="group" {...attributes} style={[styles.group, style]}>
      {avatars.slice(0, visible).map((avatar, index) =>
        React.cloneElement(avatar, {
          size,
          config,
          ...avatar.props,
          style: [index > 0 ? overlap : undefined, avatar.props.style],
        }),
      )}
      {overflow > 0 ? (
        <Avatar
          size={size}
          initials={`+${overflow}`}
          name={formatCount(t("Avatar.More"), overflow)}
          config={config}
          style={overlap}
        />
      ) : null}
    </View>
  );
};

AvatarGroup.displayName = "Avatar.Group";
export default AvatarGroup;
