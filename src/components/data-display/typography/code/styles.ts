import { palette, radius, space } from "../../../../assets/tokens/primitives";
import { fontSize, lineHeight } from "../../../../assets/tokens/typography";
import createStyles, { textStyles, viewStyles } from "../../../../libs/infrastructure/shared/createStyles";
import type { CodeTokenKind } from "./highlight";

const useStyles = createStyles(({ pick, font }) => {
  const ink = pick(palette["gray-900"], palette["gray-100"]);

  return {
    // Kod teması sayfa temasını izler: light'ta açık, dark'ta koyu zemin
    kinds: textStyles<CodeTokenKind>({
      plain: { color: ink },
      ident: { color: ink },
      comment: { color: pick(palette["gray-500"], palette["gray-400"]), fontStyle: "italic" },
      string: { color: pick(palette["cyan-700"], palette["cyan-300"]) },
      keyword: { color: pick(palette["red-600"], palette["red-400"]) },
      number: { color: pick(palette["blue-700"], palette["blue-300"]) },
      type: { color: pick(palette["orange-700"], palette["orange-400"]) },
      tag: { color: pick(palette["green-700"], palette["green-400"]) },
      attr: { color: pick(palette["cyan-700"], palette["cyan-300"]) },
    }),
    ...viewStyles({
      root: {
        flexGrow: 0,
        borderRadius: radius[8],
        backgroundColor: pick(palette["gray-50"], palette["gray-900"]),
      },
      content: { padding: space[16] },
    }),
    ...textStyles({
      code: { ...font("code", "default"), color: ink, fontSize: fontSize[13], lineHeight: lineHeight[20] },
    }),
  };
});

export default useStyles;
