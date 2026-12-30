import type { IInputBaseProps } from "../IProps";

interface IProps extends Omit<IInputBaseProps, "multiline" | "maxLength" | "required"> {
  /** Number of digits. */
  character: number;
  /** Hides the digits. */
  secureTextEntry?: boolean;
}

export default IProps;
