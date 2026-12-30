import BadgeBase from "./Badge";
import BadgeRibbon from "./Ribbon";

type BadgeComponent = typeof BadgeBase & { Ribbon: typeof BadgeRibbon };

const Badge = BadgeBase as BadgeComponent;
Badge.Ribbon = BadgeRibbon;

export default Badge;
