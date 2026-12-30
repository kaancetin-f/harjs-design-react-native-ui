import type { FileCategory, MimeTypes, UploadFile } from "../types";

type FileInfo = { category: FileCategory; readableType: string; commonExtensions: string[] };

const FILE_TYPES: Record<MimeTypes, FileInfo> = {
  // Images
  "image/jpeg": {
    category: "image",
    readableType: "JPEG Image",
    commonExtensions: [".jpg", ".jpeg"],
  },
  "image/png": {
    category: "image",
    readableType: "PNG Image",
    commonExtensions: [".png"],
  },
  "image/gif": {
    category: "image",
    readableType: "GIF Image",
    commonExtensions: [".gif"],
  },
  "image/webp": {
    category: "image",
    readableType: "WebP Image",
    commonExtensions: [".webp"],
  },
  "image/svg+xml": {
    category: "image",
    readableType: "SVG Vector Image",
    commonExtensions: [".svg"],
  },
  "image/bmp": {
    category: "image",
    readableType: "Bitmap Image",
    commonExtensions: [".bmp"],
  },
  "image/tiff": {
    category: "image",
    readableType: "TIFF Image",
    commonExtensions: [".tiff", ".tif"],
  },

  // Documents
  "application/pdf": {
    category: "document",
    readableType: "PDF Document",
    commonExtensions: [".pdf"],
  },
  "application/msword": {
    category: "document",
    readableType: "Word Document (Legacy)",
    commonExtensions: [".doc"],
  },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
    category: "document",
    readableType: "Word Document",
    commonExtensions: [".docx"],
  },

  // Spreadsheets
  "application/vnd.ms-excel": {
    category: "spreadsheet",
    readableType: "Excel Spreadsheet (Legacy)",
    commonExtensions: [".xls"],
  },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": {
    category: "spreadsheet",
    readableType: "Excel Spreadsheet",
    commonExtensions: [".xlsx"],
  },
  "text/csv": {
    category: "spreadsheet",
    readableType: "CSV File",
    commonExtensions: [".csv"],
  },

  // Presentations
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": {
    category: "presentation",
    readableType: "PowerPoint Presentation",
    commonExtensions: [".pptx"],
  },

  // Archives
  "application/zip": {
    category: "archive",
    readableType: "ZIP Archive",
    commonExtensions: [".zip"],
  },
  "application/x-rar-compressed": {
    category: "archive",
    readableType: "RAR Archive",
    commonExtensions: [".rar"],
  },
  "application/x-7z-compressed": {
    category: "archive",
    readableType: "7-Zip Archive",
    commonExtensions: [".7z"],
  },
  "application/gzip": {
    category: "archive",
    readableType: "GZIP Archive",
    commonExtensions: [".gz"],
  },

  // Text & Code
  "text/plain": {
    category: "text",
    readableType: "Text File",
    commonExtensions: [".txt"],
  },
  "text/html": {
    category: "text",
    readableType: "HTML Document",
    commonExtensions: [".html", ".htm"],
  },
  "application/json": {
    category: "json",
    readableType: "JSON File",
    commonExtensions: [".json"],
  },
  "application/xml": {
    category: "xml",
    readableType: "XML File",
    commonExtensions: [".xml"],
  },

  // Video
  "video/mp4": {
    category: "video",
    readableType: "MP4 Video",
    commonExtensions: [".mp4"],
  },
  "video/quicktime": {
    category: "video",
    readableType: "QuickTime Video",
    commonExtensions: [".mov"],
  },
  "video/x-msvideo": {
    category: "video",
    readableType: "AVI Video",
    commonExtensions: [".avi"],
  },
  "video/x-matroska": {
    category: "video",
    readableType: "MKV Video",
    commonExtensions: [".mkv"],
  },
  "video/webm": {
    category: "video",
    readableType: "WebM Video",
    commonExtensions: [".webm"],
  },
  "video/x-flv": {
    category: "video",
    readableType: "FLV Video",
    commonExtensions: [".flv"],
  },

  // Audio
  "audio/mpeg": {
    category: "audio",
    readableType: "MP3 Audio",
    commonExtensions: [".mp3"],
  },
  "audio/wav": {
    category: "audio",
    readableType: "WAV Audio",
    commonExtensions: [".wav"],
  },
  "audio/ogg": {
    category: "audio",
    readableType: "OGG Audio",
    commonExtensions: [".ogg"],
  },
  "audio/aac": {
    category: "audio",
    readableType: "AAC Audio",
    commonExtensions: [".aac"],
  },
  "audio/flac": {
    category: "audio",
    readableType: "FLAC Audio",
    commonExtensions: [".flac"],
  },

  // Binary/Other
  "application/octet-stream": {
    category: "binary",
    readableType: "Binary File",
    commonExtensions: [],
  },
};

const isKnown = (type: string | undefined): type is MimeTypes => type !== undefined && type in FILE_TYPES;

/** Seçici türü vermediyse dosya adının uzantısından bulur. */
export const getMimeType = ({ name, type }: Pick<UploadFile, "name" | "type">): string => {
  if (type) return type;
  const extension = name.slice(name.lastIndexOf(".")).toLowerCase();
  const match = (Object.keys(FILE_TYPES) as MimeTypes[]).find((key) =>
    FILE_TYPES[key].commonExtensions.includes(extension),
  );
  return match ?? "application/octet-stream";
};

export const getFileInfo = (type: string): FileInfo =>
  isKnown(type) ? FILE_TYPES[type] : { category: "other", readableType: type, commonExtensions: [] };
