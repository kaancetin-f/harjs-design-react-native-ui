import AvatarBase from "./Avatar";
import AvatarGroup from "./group";

type AvatarComponent = typeof AvatarBase & { Group: typeof AvatarGroup };

const Avatar = AvatarBase as AvatarComponent;
Avatar.Group = AvatarGroup;

export default Avatar;
