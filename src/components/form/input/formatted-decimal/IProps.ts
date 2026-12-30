import type DecimalProps from "../decimal/IProps";

interface IProps extends DecimalProps {
  /** Number of decimals. Missing ones are completed when the field loses focus. @default { minimum: 0, maximum: 2 } */
  digits?: { minimum?: number; maximum?: number };
}

export default IProps;
