import { getMimeType } from "../../../libs/infrastructure/shared/FILE.ts";
import type { MimeTypes, UploadFile, UploadFileStatus } from "../../../libs/infrastructure/types";

export type FileError = "type" | "size";
export type FileState = "ready" | "uploading" | "success" | "error";

const MEGABYTE = 1024 * 1024;

export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < MEGABYTE) return `${(bytes / 1024).toFixed(bytes < 10 * 1024 ? 2 : 1)} KB`;
  return `${(bytes / MEGABYTE).toFixed(1)} MB`;
};

export const getFileError = (
  file: UploadFile,
  { allowedTypes, maxSize }: { allowedTypes?: MimeTypes[]; maxSize?: number },
): FileError | undefined => {
  if (allowedTypes && !(allowedTypes as string[]).includes(getMimeType(file))) return "type";
  if (maxSize && file.size !== undefined && file.size > maxSize * MEGABYTE) return "size";
  return undefined;
};

/** Çoklu seçimde aynı adlı dosya ikinci kez eklenmez; ilerleme dosya adıyla izlenir. */
const getUniqueName = (name: string, taken: Set<string>): string => {
  const dot = name.lastIndexOf(".");
  const [base, extension] = dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ""];
  let next = name;
  for (let count = 1; taken.has(next); count += 1) next = `${base} (${count})${extension}`;
  return next;
};

export const mergeFiles = (current: UploadFile[], picked: UploadFile[], multiple: boolean): UploadFile[] => {
  const base = multiple ? current : [];
  const names = new Set(base.map((file) => file.name));
  const uris = new Set(base.map((file) => file.uri));
  const unique = picked.flatMap((file) => {
    if (uris.has(file.uri)) return [];
    const name = getUniqueName(file.name, names);
    uris.add(file.uri);
    names.add(name);
    return name === file.name ? [file] : [{ ...file, name }];
  });
  return [...base, ...(multiple ? unique : unique.slice(0, 1))];
};

export const getFileState = (status: UploadFileStatus | undefined, error: FileError | undefined): FileState =>
  error ? "error" : (status ?? "ready");

/** Yardım metnindeki kısa tür adı: "image/svg+xml" yerine SVG. */
export const getTypeLabel = (type: MimeTypes): string => {
  const name = type.split("/")[1].split("+")[0];
  return (name.includes(".") ? name.slice(name.lastIndexOf(".") + 1) : name).toUpperCase();
};
