import type { ValidationProps, ValidationShape } from "../types";

const PATTERNS = {
  phone: { pattern: /^\d{7,14}$/, clean: /\D/g },
  email: { pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ },
  iban: { pattern: /^TR\d{24}$/, clean: /\s/g },
  "account-number": { pattern: /^\d{6,16}$/ },
} as const;

const isEmpty = (value: unknown): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  return typeof value === "object" && !(value instanceof Date) && Object.keys(value).length === 0;
};

const lengthOf = (value: unknown): number =>
  typeof value === "string" || Array.isArray(value) ? value.length : isEmpty(value) ? 0 : String(value).length;

const fails = (value: unknown, { type, value: limit }: ValidationShape): boolean => {
  if (type === "required") return isEmpty(value);
  if (type === "minimum") return lengthOf(value) < Number(limit);
  if (type === "maximum") return lengthOf(value) > Number(limit);

  if (isEmpty(value)) return true;
  const rule: { pattern: RegExp; clean?: RegExp } = PATTERNS[type];
  const text = String(value);
  return !rule.pattern.test(rule.clean ? text.replace(rule.clean, "") : text);
};

const read = (source: unknown, path: string[]): unknown =>
  path.reduce<unknown>((current, key) => (current as Record<string, unknown> | null | undefined)?.[key], source);

/**
 * Kuralları çalıştırır ve alan adına göre ilk hatayı döner. Anahtar: adımlı formda `2_ad`, dizi alanında
 * `ad_<trackByValue>`.
 */
export const validate = <TData extends object>(
  data: TData,
  params: ValidationProps<TData>[],
): Record<string, string> => {
  const errors: Record<string, string> = {};

  params.forEach((param) => {
    const value: unknown = data?.[param.key];
    const path = param.subkey?.split(".") ?? [];
    const name = path[path.length - 1] ?? String(param.key);

    const check = (current: unknown, track?: unknown) => {
      const key = [param.step || undefined, name, track].filter((part) => part !== undefined).join("_");
      param.shape?.forEach((shape) => {
        if (errors[key]) return;
        const failed = param.where ? param.where(data) : fails(current, shape);
        if (failed) errors[key] = shape.message.replace("{0}", String(shape.value ?? "{0}"));
      });
    };

    if (path.length === 1 && Array.isArray(value)) {
      value.forEach((item: unknown) => check(read(item, path), read(item, ["trackByValue"])));
    } else check(read(value, path));
  });

  return errors;
};

/** Yalnız verilen adımın hatalarını, adım öneki olmadan döner. */
export const errorsOfStep = (errors: Record<string, string>, step?: number): Record<string, string> => {
  if (!step) return errors;
  const prefix = `${step}_`;
  return Object.fromEntries(
    Object.entries(errors)
      .filter(([key]) => key.startsWith(prefix))
      .map(([key, message]) => [key.slice(prefix.length), message]),
  );
};
