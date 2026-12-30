import { useState } from "react";
import { errorsOfStep, validate } from "../../../infrastructure/shared/VALIDATION";
import type { Errors, ValidationProps } from "../../../infrastructure/types";

/**
 * Checks form data against rules. Errors appear after the first `onSubmit` and follow the data from then on.
 * With `step`, only the rules of that step count.
 */
const useValidation = <TData extends object>(data: TData, params: ValidationProps<TData>[], step?: number) => {
  // states
  const [submitted, setSubmit] = useState(false);

  // variables
  const failures = errorsOfStep(validate(data, params), step);

  // methods
  const onSubmit = (callback: (result: boolean) => void): void => {
    setSubmit(true);
    const hasRules = params.length > 0 && Object.keys(data ?? {}).length > 0;
    callback(hasRules && Object.keys(failures).length === 0);
  };

  return { onSubmit, setSubmit, errors: (submitted ? failures : {}) as Errors<TData> };
};

export default useValidation;
