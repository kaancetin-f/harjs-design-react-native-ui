import { useState } from "react";

/** Prop verilmişse onu, verilmemişse iç state'i kullanan değer; yazma her durumda onChange'i çağırır. */
const useControlled = <T>(value: T | undefined, initial: T, onChange?: (value: T) => void) => {
  // states
  const [uncontrolled, setUncontrolled] = useState(initial);

  // methods
  const update = (next: T) => {
    if (value === undefined) setUncontrolled(() => next);
    onChange?.(next);
  };

  return [value ?? uncontrolled, update] as const;
};

export default useControlled;
