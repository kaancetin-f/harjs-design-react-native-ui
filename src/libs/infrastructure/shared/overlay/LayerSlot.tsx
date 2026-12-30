import React, { Fragment } from "react";
import { useContext } from "react";
import { hostOf, LayerContext, useOverlayStack } from "./stack";
import type { LayerName } from "./stack";

type LayerSlotProps = {
  /** Katmanları çizen pencere; verilmezse kök. */
  host?: string;
  /** Kökte her provider yalnız kendi katmanlarını çizer. */
  only?: LayerName[];
};

const LayerSlot: React.FC<LayerSlotProps> = ({ host, only }) => {
  // hooks
  const layers = useContext(LayerContext);
  const stack = useOverlayStack();

  // variables
  const names = (only ?? (Object.keys(layers) as LayerName[])).filter((name) => hostOf(stack, name) === host);

  return names.map((name) => <Fragment key={name}>{layers[name]}</Fragment>);
};

LayerSlot.displayName = "LayerSlot";
export default LayerSlot;
