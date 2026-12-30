import { useState } from "react";
import useValidation from "../../../libs/core/application/hooks/useValidation";
import type { ValidationProps } from "../../../libs/infrastructure/types";
import { clampStep, getStepPressAction } from "./helpers";

export type StepsValidation<TData> = { data: TData; rules: ValidationProps<TData>[] };

type StepsOptions<TData> = {
  count: number;
  currentStep?: number;
  onChange?: (step: number) => void;
  validation?: StepsValidation<TData>;
  isAutomatic?: boolean;
};

const NO_RULES: never[] = [];

/** Steps ve Wizard'ın ortak adım geçişi: etkin adım, doğrulama ve basılabilirlik. */
const useSteps = <TData extends object>({
  count,
  currentStep,
  onChange,
  validation,
  isAutomatic,
}: StepsOptions<TData>) => {
  // states
  const [uncontrolledStep, setUncontrolledStep] = useState(0);

  // variables
  const active = clampStep(currentStep ?? uncontrolledStep, count);
  const options = { isAutomatic, hasValidation: validation !== undefined };

  // hooks
  const { errors, onSubmit, setSubmit } = useValidation<TData>(
    validation?.data ?? ({} as TData),
    validation?.rules ?? NO_RULES,
    active + 1,
  );

  // methods
  const commit = (step: number) => {
    if (currentStep === undefined) setUncontrolledStep(step);
    onChange?.(step);
    setSubmit(false);
  };

  /** Doğrulama varsa yalnız etkin adım geçerliyken çalıştırır. */
  const whenValid = (callback: () => void) => {
    if (!validation) callback();
    else {
      onSubmit((valid) => {
        if (valid) callback();
      });
    }
  };

  const goTo = (target: number) => {
    const step = clampStep(target, count);
    const action = getStepPressAction(step, active, options);
    if (action === "commit") commit(step);
    if (action === "validate") whenValid(() => commit(step));
  };

  const reset = () => {
    if (currentStep === undefined) setUncontrolledStep(0);
    setSubmit(false);
  };

  return {
    active,
    errors,
    goTo,
    reset,
    whenValid,
    isBlocked: (index: number) => getStepPressAction(index, active, options) === "blocked",
  };
};

export default useSteps;
