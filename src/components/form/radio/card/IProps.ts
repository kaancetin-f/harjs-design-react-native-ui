import type CardProps from "../../checkbox/card/IProps";
import type RadioProps from "../IProps";

interface IProps extends Omit<CardProps, "onChange">, Pick<RadioProps, "value" | "onChange"> {}

export default IProps;
