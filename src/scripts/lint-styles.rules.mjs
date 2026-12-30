// Ölçü ve renk taşıyan stil alanları. flex, opacity, aspectRatio gibi birimsiz alanlar serbesttir.
const LENGTH =
  /\b((?:min|max)?(?:[wW]idth|[hH]eight)|(?:margin|padding)\w*|(?:row|column)?[gG]ap|top|right|bottom|left|start|end|inset\w*|border\w*(?:Width|Radius)|fontSize|lineHeight|letterSpacing|strokeWidth|elevation)\s*:\s*-?(?!0\b(?!\.))\d/;
const FONT_WEIGHT = /\bfontWeight\s*:\s*["'\d]/;
const COLOR = /["'`](?:#[0-9a-fA-F]{3,8}|(?:rgb|hsl)a?\()/;
const NAMED_COLOR = /\b(?:color|\w+Color|fill|stroke)\s*:\s*["'](?!transparent|none|primary)[a-z]+["']/;

const RULES = [LENGTH, FONT_WEIGHT, COLOR, NAMED_COLOR];

/** Açıklamaları atlayarak ham değer içeren satırları döndürür. */
export function findRawValues(source) {
  const code = source
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "))
    .replace(/(^|\s)\/\/.*$/gm, "$1");

  return code
    .split("\n")
    .map((text, index) => ({ line: index + 1, text: text.trim() }))
    .filter(({ text }) => RULES.some((rule) => rule.test(text)));
}
