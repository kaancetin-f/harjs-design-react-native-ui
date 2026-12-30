import React, { useState } from "react";
import type { ReactElement } from "react";
import { iconSize } from "../../../../assets/tokens/scale";
import useLocale from "../../../../libs/core/application/hooks/useLocale";
import ButtonEN from "../../../../libs/core/application/locales/button/en";
import ButtonTR from "../../../../libs/core/application/locales/button/tr";
import { Icon } from "../../../icons";
import Button from "../Button";
import type IButtonProps from "../IProps";
import Menu from "../Menu";
import type IProps from "./IProps";

const ButtonAction: React.FC<IProps> = ({
  children,
  title,
  variant = "outlined",
  size,
  _color = "gray",
  _icon,
  accessibilityLabel,
  config,
  style,
  ...itemProps
}) => {
  // states
  const [open, setOpen] = useState(false);

  // hooks
  const t = useLocale(config?.locale, ButtonTR, ButtonEN);

  // variables
  const items = React.Children.toArray(children).filter((child): child is ReactElement<IButtonProps> =>
    React.isValidElement(child),
  );

  return (
    <Menu open={open} onChange={setOpen} items={items} itemProps={itemProps} containerStyle={style}>
      <Button
        variant={variant}
        color={_color}
        size={size}
        shape={title ? undefined : "square"}
        icon={_icon ?? { element: <Icon icon="DotsThree" size={iconSize.md} /> }}
        accessibilityLabel={accessibilityLabel ?? (title ? undefined : t("Button.Menu"))}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen((current) => !current)}
      >
        {title}
      </Button>
    </Menu>
  );
};

ButtonAction.displayName = "Button.Action";
export default ButtonAction;
