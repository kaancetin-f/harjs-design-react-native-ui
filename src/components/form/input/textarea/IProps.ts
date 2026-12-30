import type { IInputBaseProps } from "../IProps";

interface IProps extends Omit<IInputBaseProps, "multiline"> {
  /** Lines visible before the text scrolls. @default 4 */
  rows?: number;
}

export default IProps;
