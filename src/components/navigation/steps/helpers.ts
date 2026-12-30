export type StepStatus = "pending" | "in-progress" | "completed";
export type StepPressAction = "ignore" | "commit" | "validate" | "blocked";

export const getStepStatus = (current: number, index: number): StepStatus => {
  if (current < index) return "pending";
  if (current === index) return "in-progress";
  return "completed";
};

export const clampStep = (step: number, count: number) => {
  if (count <= 0 || !Number.isFinite(step)) return 0;
  return Math.min(Math.max(0, Math.trunc(step)), count - 1);
};

/** Doğrulama varken yalnız bir sonraki adıma, o da form geçerliyse gidilir. */
export const getStepPressAction = (
  target: number,
  current: number,
  options: { isAutomatic?: boolean; hasValidation: boolean },
): StepPressAction => {
  if (options.isAutomatic) return "blocked";
  if (target === current) return "ignore";
  if (target < current || !options.hasValidation) return "commit";
  return target === current + 1 ? "validate" : "blocked";
};
