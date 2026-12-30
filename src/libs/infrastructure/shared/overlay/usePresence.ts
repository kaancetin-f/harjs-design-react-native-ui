import { useEffect, useState } from "react";

/**
 * Kapanan içeriği çıkış geçişi bitene kadar ekranda tutar. `entered`, ilk karede kapalı görünümü çizdirip
 * ardından açık görünüme geçirir; geçiş ancak böyle başlar.
 */
const usePresence = (open: boolean, exitDuration: number) => {
  // states
  const [mounted, setMounted] = useState(open);
  const [entered, setEntered] = useState(false);

  if (open && !mounted) setMounted(true);
  if (!open && entered) setEntered(false);

  // useEffects
  useEffect(() => {
    if (!open) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setEntered(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [open]);

  useEffect(() => {
    if (open || !mounted) return;
    const timeout = setTimeout(() => setMounted(false), exitDuration);
    return () => clearTimeout(timeout);
  }, [open, mounted, exitDuration]);

  return { mounted, entered };
};

export default usePresence;
