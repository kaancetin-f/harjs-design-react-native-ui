import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { MimeTypes, UploadFile, UploadProgress, UploadRequestOption } from "../../../libs/infrastructure/types";
import type {
  IColorProps,
  IDisabledProps,
  ISizeProps,
  IValidationProps,
} from "../../../libs/infrastructure/types/IGlobalProps";

type Props = {
  text: string;
  files: UploadFile[];
  /**
   * `files` is the full list, including files that failed `allowedTypes` or `maxSize`. `formData` holds only the
   * valid ones, and `isInvalidFileExist` tells whether any failed.
   */
  onChange: (formData: FormData, files: UploadFile[], isInvalidFileExist: boolean) => void;
  /**
   * Opens the picker of the app, such as `expo-document-picker` or an image library, and returns the chosen files.
   * Return nothing when it is cancelled.
   */
  onPick: () => Promise<UploadFile[] | UploadFile | null | undefined | void>;
  allowedTypes?: MimeTypes[];
  /** Largest size of a file in MB. */
  maxSize?: number;
  /** @default "list" */
  type?: "list" | "grid" | "dropzone";
  /** `grid` is laid out in rows and `list` in a column by default. */
  direction?: "row" | "column";
  fullWidth?: boolean;
  /** Adds the chosen files to the list instead of replacing it. */
  multiple?: boolean;
  /** Progress by file name. Use it when the app runs the request itself. */
  progress?: UploadProgress;
  /** Uploads a file. Called for each valid file when it is added. Entries of `progress` take precedence. */
  onRequest?: (options: UploadRequestOption) => void | Promise<void>;
  /** Shows a preview button on the files. */
  onPreview?: (file: UploadFile) => void;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
  style?: StyleProp<ViewStyle>;
} & ISizeProps &
  IColorProps &
  IValidationProps &
  IDisabledProps &
  Omit<ViewProps, "children" | "style">;

export default Props;
