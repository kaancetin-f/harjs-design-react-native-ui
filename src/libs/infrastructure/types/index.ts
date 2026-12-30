import type { ReactElement, ReactNode } from "react";

export type { CodeToken, CodeTokenKind, Highlighter } from "../../../components/data-display/typography/code/highlight";
export type { FontConfig, FontMap, Theme, ThemeMode, ThemePreference } from "../../core/application/contexts/theme";

export type Variants = "filled" | "surface" | "surface-borderless" | "outlined" | "dashed" | "borderless";

export type Status = "primary" | "secondary" | "success" | "danger" | "warning" | "information";

export type GrayColorScale =
  | "gray-50"
  | "gray-100"
  | "gray-200"
  | "gray-300"
  | "gray-400"
  | "gray-500"
  | "gray-600"
  | "gray-700"
  | "gray-800"
  | "gray-900";

/** Figma'da rol zinciri olmayan, primitive tonları doğrudan kullanan renkler. */
export type PaletteHue = "blue" | "purple" | "pink" | "orange" | "yellow" | "green" | "teal" | "cyan";

export type Color = "primary" | "red" | "gray" | "white" | PaletteHue;

export type ParagraphColors = Color | GrayColorScale;
export type CardColors = Color | GrayColorScale;

export type Border = { radius: BorderRadiuses };
export type BorderRadiuses = "0" | "2" | "4" | "6" | "8" | "12" | "16" | "20" | "40" | "full";

export type Sizes = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export type DrawerSizes = Sizes | "3xl" | "4xl" | "5xl" | "6xl" | "full";
export type DrawerPlacement = "left" | "right" | "bottom";

export type FontWeight = "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900";

export type Icon = { element: ReactElement; position?: "start" | "end" };

export interface TabProps {
  title: string;
  content: ReactNode;
  icon?: Icon;
  disabled?: boolean;
  config?: { canBeClosed?: boolean };
}

export type PieChartDataType = { text: string; value: number };

export type Icons =
  | "Add"
  | "ArrowDown"
  | "ArrowDownUp"
  | "ArrowLeft"
  | "ArrowRight"
  | "ArrowUp"
  | "Bold"
  | "BulletList"
  | "Calendar"
  | "CameraReels"
  | "CaretDoubleLeft"
  | "CaretDoubleRight"
  | "CaretLeft"
  | "CaretRight"
  | "Check"
  | "CheckAll"
  | "CheckCircle"
  | "CheckCircle-Fill"
  | "ChevronBarLeft"
  | "ChevronBarRight"
  | "ChevronDown"
  | "ChevronExpand"
  | "ChevronUp"
  | "Circle"
  | "Clock"
  | "CloseCircle"
  | "CloseSquare"
  | "CloudUpload-Fill"
  | "Columns"
  | "CreditCard"
  | "Dash"
  | "Document"
  | "Download"
  | "ExclamationCircle"
  | "ExclamationDiamond-Fill"
  | "Export"
  | "Eye-Fill"
  | "File"
  | "FileAudio"
  | "FileCode"
  | "FileEarmark-Fill"
  | "FileImage"
  | "FileSvg"
  | "FileTypeCsv"
  | "FileTypeDoc"
  | "FileTypeDocx"
  | "FileTypeHtml"
  | "FileTypeJson"
  | "FileTypePdf"
  | "FileTypePptx"
  | "FileTypeTxt"
  | "FileTypeXls"
  | "FileTypeXlsx"
  | "FileTypeXml"
  | "FileTypeZip"
  | "FileVideo"
  | "Filter"
  | "Floppy-Fill"
  | "Folder"
  | "Front"
  | "GripVertical"
  | "Import"
  | "Inbox-Fill"
  | "Info"
  | "Information-Circle-Fill"
  | "Italic"
  | "NumberList"
  | "Spinner"
  | "Strikethrough"
  | "TextAlingCenter"
  | "TextAlingLeft"
  | "TextAlingRight"
  | "DotsThree"
  | "SquaresFour"
  | "ListBullets"
  | "Envelope"
  | "Bell"
  | "MagnifyingGlass"
  | "User"
  | "ThreeDotsVertical"
  | "TickCircle"
  | "Trash-Fill"
  | "Underline"
  | "Upload"
  | "Warning"
  | "Warning-Fill"
  | "X"
  | "XCircle"
  | "XCircle-Fill"
  | "Eye"
  | "EyeSlash"
  | "Lock"
  | "Trash"
  | "UserPlus"
  | "UserMinus"
  | "LinkSimple"
  | "Copy"
  | "ShieldWarning"
  | "UsersThree"
  | "Star-Fill"
  | "Heart-Fill"
  | "ArrowUUpLeft"
  | "ArrowUUpRight"
  | "TextHOne"
  | "TextHTwo"
  | "TextHThree"
  | "Quotes";

/** An option of Select and Input.Phone. */
export type Option = { value: string | number | null; text: string };

/** Reason a tag was not accepted by `Input.Tags`. */
export type InputTagRejectReason = "max" | "duplicate" | "invalid";
export type InputTagRejection = { value: string; reason: InputTagRejectReason };

export type ValidationShape = {
  type: "required" | "minimum" | "maximum" | "email" | "phone" | "iban" | "account-number";
  value?: string | number;
  /** `{0}` is replaced with `value`. */
  message: string;
};

/** A rule set of `useValidation`. */
export interface ValidationProps<T> {
  /** Field of the data the rules apply to. */
  key: keyof T;
  /** Path inside the field when it holds an object, such as `address.city`. */
  subkey?: string;
  /** Step of a multi-step form the field belongs to. */
  step?: number;
  /** Rules, checked in order. The first one that fails gives the message. */
  shape?: ValidationShape[];
  /** Custom rule: the first message of `shape` is shown when it returns `true`. */
  where?: (param: T) => boolean;
}

/** Error messages by field name. */
export type Errors<TData> = Partial<{ [key in keyof TData]: string }>;
