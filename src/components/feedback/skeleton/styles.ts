import { radius, space } from "../../../assets/tokens/primitives";
import { duration, size } from "../../../assets/tokens/scale";
import COLOR from "../../../libs/infrastructure/shared/COLOR";
import createStyles, { viewStyles } from "../../../libs/infrastructure/shared/createStyles";

// Parlama iki kutu genişliğindedir ve soldan sağa bir kutu boyu dışarıdan gelir
export const shine = {
  animationName: {
    from: { transform: [{ translateX: "-75%" }] },
    to: { transform: [{ translateX: "25%" }] },
  },
  animationDuration: duration[1600],
  animationTimingFunction: "linear",
  animationIterationCount: "infinite",
} as const;

const useStyles = createStyles(({ color }) => {
  const highlight = COLOR.Alpha(color.backgroundNeutralWeak, 32);
  const clear = COLOR.Alpha(color.backgroundNeutralWeak, 0);

  return viewStyles({
    root: { overflow: "hidden", backgroundColor: color.backgroundNeutralWeaker },
    line: { width: space[120], height: space[10], borderRadius: radius[4] },
    circle: { width: space[32], height: space[32], borderRadius: radius.full },
    block: { width: size[96], height: space[48], borderRadius: radius[12] },
    shine: {
      width: "200%",
      height: "100%",
      backgroundImage: `linear-gradient(90deg, ${clear} 20%, ${highlight} 50%, ${clear} 80%)`,
    },
  });
});

export default useStyles;
