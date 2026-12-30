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

// Upload
/** A file returned by the picker of the app. */
export type UploadFile = {
  /** Address on the device, such as `file:///...`. */
  uri: string;
  name: string;
  /** MIME type. Taken from the extension when the picker does not give it. */
  type?: string;
  /** Bytes. */
  size?: number;
};

/** Lifecycle state for an individual file in the Upload component. */
export type UploadFileStatus = "ready" | "uploading" | "success" | "error";

/** Progress snapshot for a single file keyed by file name. */
export type UploadProgressItem = {
  /** Completion percentage in the range `0–100`. */
  percent: number;
  /** Current upload lifecycle status. Defaults to `"uploading"` when omitted. */
  status?: UploadFileStatus;
};

/**
 * Controlled progress map keyed by `UploadFile.name`.
 * Drive this from the parent after `onChange`, or let `onRequest` manage it.
 */
export type UploadProgress = Record<string, UploadProgressItem>;

/**
 * Contract for a consumer-provided upload handler.
 * Call `onProgress` / `onSuccess` / `onError` to keep the UI in sync.
 */
export type UploadRequestOption = {
  file: UploadFile;
  onProgress: (percent: number) => void;
  onSuccess: () => void;
  onError: (error?: Error) => void;
};

// Media Registry Types
export type MimeTypes =
  | "image/jpeg"
  | "image/png"
  | "image/gif"
  | "image/webp"
  | "image/svg+xml"
  | "image/bmp"
  | "image/tiff"
  | "application/pdf"
  | "application/msword"
  | "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  | "application/vnd.ms-excel"
  | "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  | "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  | "application/zip"
  | "application/x-rar-compressed"
  | "application/x-7z-compressed"
  | "application/gzip"
  | "application/json"
  | "application/xml"
  | "text/plain"
  | "text/csv"
  | "text/html"
  | "video/mp4"
  | "video/quicktime"
  | "video/x-msvideo"
  | "video/x-matroska"
  | "video/webm"
  | "video/x-flv"
  | "audio/mpeg"
  | "audio/wav"
  | "audio/ogg"
  | "audio/aac"
  | "audio/flac"
  | "application/octet-stream";

export type FileCategory =
  | "image"
  | "document"
  | "spreadsheet"
  | "presentation"
  | "archive"
  | "text"
  | "video"
  | "audio"
  | "json"
  | "xml"
  | "binary"
  | "other";

/** A step of Steps and Wizard. */
export interface StepProps {
  key: string;
  title: string;
  description?: string;
  content: ReactNode;
  icon?: Icons;
}

/** Views of Calendar. */
export type CalendarView = "Day" | "Week" | "Month" | "Year";

/** A column of Table. */
export interface TableColumnProps<T> {
  title?: string;
  /** Field of the column; `nestedKey` reads a field inside an object. */
  key?: keyof T | { field: keyof T; nestedKey: string };
  /** Custom content of the cell. */
  render?: (item: T) => ReactNode;
  /** @default true */
  isShow?: boolean;
  config?: {
    /** Columns without a width are at least 150 wide and share the free space. */
    width?: number;
    alignContent?: "left" | "center" | "right";
    /** `nowrap` cuts the text at the end of the first line. @default "wrap" */
    textWrap?: "wrap" | "nowrap";
    /** `false` turns off the sorting of this column. */
    isProperties?: boolean;
  };
}
