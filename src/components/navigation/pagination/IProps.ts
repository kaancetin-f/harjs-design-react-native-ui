import type { StyleProp, ViewProps, ViewStyle } from "react-native";

interface IProps extends Omit<ViewProps, "children" | "style"> {
  /** Makes the component controlled. */
  currentPage?: number;
  /** Initial page when uncontrolled. @default 1 */
  defaultCurrent?: number;
  totalRecords: number;
  /** @default 10 */
  perPage?: number;
  /** Shows the range of the records, such as 11–20 / 94. @default true */
  showTotal?: boolean;
  /** Field that goes to the typed page. */
  showQuickJumper?: boolean;
  /** Buttons of the first and last page. Shown when there is room for the page numbers. @default true */
  showFirstLast?: boolean;
  loading?: boolean;
  onChange?: (currentPage: number, perPage: number) => void;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
