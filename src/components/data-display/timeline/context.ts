import { createContext } from "react";
import type { Color } from "../../../libs/infrastructure/types";
import type IProps from "./IProps";
import type { TimelineConnectorType, TimelineSide, TimelineSize } from "./IProps";

export type TimelineContextValue = {
  color: Color;
  variant: NonNullable<IProps["variant"]>;
  size: TimelineSize;
  /** İşaretin köşe yarıçapı */
  radius: number;
  side: TimelineSide;
  /** Dönüşümlü düzende iki yan eşit genişliktedir. */
  alternate: boolean;
  connectorType: TimelineConnectorType;
  hasConnector: boolean;
  /** Son öğe değilse ya da çizgi son öğeden sonra da sürüyorsa altta boşluk kalır. */
  nextIsDot: boolean;
  /** Karşı içeriklerin en genişi; bütün öğelerin çizgisi aynı hizada kalsın diye ortak kullanılır. */
  oppositeWidth?: number;
  onOppositeWidth: (width: number) => void;
};

export const TimelineContext = createContext<TimelineContextValue>({
  color: "primary",
  variant: "filled",
  size: "md",
  radius: 0,
  side: "end",
  alternate: false,
  connectorType: "solid",
  hasConnector: false,
  nextIsDot: false,
  onOppositeWidth: () => undefined,
});
