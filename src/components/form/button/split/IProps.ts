import type IButtonProps from "../IProps";

/** Text children label the main button; `Button` children become the items of the menu. */
interface IProps extends Omit<IButtonProps, "shape" | "position" | "ref"> {
  config?: IButtonProps["config"] & {
    /** Name of the arrow button for screen readers. */
    menuLabel?: string;
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
}

export default IProps;
