import React from "react";
import { Pressable, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";
import type IProps from "./IProps";
import { iconSize } from "../../../assets/tokens/scale";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import StepsEN from "../../../libs/core/application/locales/steps/en";
import StepsTR from "../../../libs/core/application/locales/steps/tr";
import injectErrors from "../../../libs/infrastructure/shared/injectErrors";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import type { Color, StepProps } from "../../../libs/infrastructure/types";
import Button from "../../form/button/Button";
import { Icon } from "../../icons";
import { getStepStatus } from "./helpers";
import useStyles, { progressTransition } from "./styles";
import useSteps from "./useSteps";

const STATUS_TEXT = {
  pending: "Steps.Status.Pending",
  "in-progress": "Steps.Status.InProgress",
  completed: "Steps.Status.Completed",
} as const;

const Steps = <TData extends object>({
  children,
  steps,
  currentStep,
  onChange,
  validation,
  variant = "horizontal",
  config,
  labels,
  style,
  ...attributes
}: IProps<TData>) => {
  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const tones = useTones().color;
  const reducedMotion = useReducedMotion();
  const t = useLocale(config?.locale, StepsTR, StepsEN);
  const { active, errors, goTo, isBlocked } = useSteps({
    count: steps.length,
    currentStep,
    onChange,
    validation,
    isAutomatic: config?.isAutomatic,
  });

  // variables
  const vertical = variant === "vertical";
  const current = steps[active];
  const stepLabel = labels?.step ?? t("Steps.Step");
  const resolve = (value: string | undefined, fallback: string) =>
    value === undefined ? fallback : value in tones ? tones[value as Color].solid : value;
  const colors = {
    current: resolve(config?.theme?.current, theme.color.backgroundBrandDefault),
    completed: resolve(config?.theme?.completed, theme.color.backgroundBrandDefault),
    pending: resolve(config?.theme?.pending, theme.color.borderSubtle),
  };

  // methods
  const renderMarker = (step: StepProps, index: number) => {
    const status = getStepStatus(active, index);
    if (status === "completed") {
      return (
        <View style={[styles.marker, { backgroundColor: colors.completed, borderColor: colors.completed }]}>
          <Icon icon="Check" size={iconSize.sm} color={theme.color.iconOnDark} />
        </View>
      );
    }

    const isCurrent = status === "in-progress";
    const mark = isCurrent ? theme.color.iconOnDark : theme.color.iconPrimary;
    const content = step.icon ? (
      <Icon icon={step.icon} size={iconSize.sm} color={mark} />
    ) : (
      <View style={[styles.dot, { backgroundColor: mark }]} />
    );
    return (
      <View style={[styles.marker, { borderColor: isCurrent ? colors.current : colors.pending }]}>
        {isCurrent ? <View style={[styles.center, { backgroundColor: colors.current }]}>{content}</View> : content}
      </View>
    );
  };

  const renderStep = (step: StepProps, index: number) => {
    const status = getStepStatus(active, index);
    const pending = status === "pending";
    const blocked = isBlocked(index);
    const isAutomatic = config?.isAutomatic;

    return (
      <View key={step.key} style={vertical ? styles.itemVertical : styles.item}>
        {index < steps.length - 1 ? (
          <View aria-hidden style={vertical ? styles.lineVertical : styles.line}>
            <View
              style={[styles.fill, { backgroundColor: status === "completed" ? colors.completed : colors.pending }]}
            />
          </View>
        ) : null}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${stepLabel} ${index + 1}: ${step.title}, ${t(STATUS_TEXT[status])}`}
          accessibilityState={{ selected: index === active, disabled: blocked }}
          disabled={blocked}
          onPress={() => goTo(index)}
          style={vertical ? styles.triggerVertical : styles.trigger}
        >
          <View style={blocked && !isAutomatic ? styles.disabled : undefined}>{renderMarker(step, index)}</View>
          <View style={vertical ? styles.copyVertical : undefined}>
            <Text
              numberOfLines={2}
              style={[styles.title, vertical ? undefined : styles.centered, pending ? styles.pendingTitle : undefined]}
            >
              {step.title}
            </Text>
            {step.description ? (
              <Text
                style={[
                  styles.description,
                  vertical ? undefined : styles.centered,
                  pending ? styles.pendingDescription : undefined,
                ]}
              >
                {step.description}
              </Text>
            ) : null}
          </View>
        </Pressable>
      </View>
    );
  };

  if (!current) return null;

  // refs
  const _rootStyle: StyleProp<ViewStyle>[] = [styles.root];
  if (config?.header) _rootStyle.push(styles.card);
  _rootStyle.push(style);

  return (
    <View {...attributes} style={_rootStyle}>
      {config?.header ? (
        <>
          <View accessibilityLiveRegion="polite" style={styles.header}>
            {current.icon ? (
              <View aria-hidden style={[styles.circle, { borderColor: colors.current }]}>
                <Icon icon={current.icon} size={iconSize.md} color={colors.current} />
              </View>
            ) : null}
            <View style={styles.headerCopy}>
              <Text style={styles.description}>{`${stepLabel} ${active + 1} / ${steps.length}`}</Text>
              <Text style={styles.headerTitle}>{current.title}</Text>
            </View>
          </View>
          <View aria-hidden style={styles.track}>
            <Animated.View
              style={[
                styles.bar,
                { backgroundColor: colors.completed, width: `${((active + 1) / steps.length) * 100}%` },
                reducedMotion ? undefined : progressTransition,
              ]}
            />
          </View>
        </>
      ) : (
        <View accessibilityLabel={t("Steps.Label")} style={vertical ? undefined : styles.row}>
          {steps.map(renderStep)}
        </View>
      )}

      <View key={current.key}>
        <TextContent style={styles.content}>
          {validation ? injectErrors(current.content, errors) : current.content}
        </TextContent>
      </View>

      {config?.isAutomatic ? null : (
        <View style={styles.buttons}>
          {active > 0 ? (
            <Button variant="outlined" color="gray" onPress={() => goTo(active - 1)}>
              {labels?.back ?? t("Steps.Button.Back")}
            </Button>
          ) : null}
          {children}
          {active < steps.length - 1 ? (
            <Button onPress={() => goTo(active + 1)}>{labels?.next ?? t("Steps.Button.Next")}</Button>
          ) : null}
        </View>
      )}
    </View>
  );
};

Steps.displayName = "Steps";
export default Steps;
