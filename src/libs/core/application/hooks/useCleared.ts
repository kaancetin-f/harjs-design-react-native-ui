import { useState } from "react";

/** Uygulama değeri `undefined` yaparak alanı temizleyince `onClear` çalışır; iç state eski seçimi göstermesin. */
const useCleared = (value: unknown, onClear: () => void) => {
  // states
  const [wasControlled, setWasControlled] = useState(value !== undefined);

  // variables
  const isControlled = value !== undefined;
  if (wasControlled !== isControlled) {
    setWasControlled(isControlled);
    if (!isControlled) onClear();
  }
};

export default useCleared;
