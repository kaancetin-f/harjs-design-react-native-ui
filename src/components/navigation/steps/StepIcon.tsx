import React from "react";
import type { StepProps } from "../../../libs/infrastructure/types";
import { Icon } from "../../icons";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";

type StepIconProps = { icon: NonNullable<StepProps["icon"]>; size: number; color: string };

/** Adımın ikonu: paketteki bir ikonun adı ya da uygulamanın kendi öğesi. */
const StepIcon: React.FC<StepIconProps> = ({ icon, size, color }) =>
  typeof icon === "string" ? (
    <Icon icon={icon} size={size} color={color} />
  ) : (
    <GraphicContext.Provider value={{ size, color }}>{icon}</GraphicContext.Provider>
  );

StepIcon.displayName = "Steps.StepIcon";
export default StepIcon;
