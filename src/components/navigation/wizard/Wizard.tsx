import React, { useEffect, useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import type { LayoutRectangle, ScrollViewInstance } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";
import type IProps from "./IProps";
import { space } from "../../../assets/tokens/primitives";
import { iconSize } from "../../../assets/tokens/scale";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import WizardEN from "../../../libs/core/application/locales/wizard/en";
import WizardTR from "../../../libs/core/application/locales/wizard/tr";
import SlideIndicator from "../../../libs/infrastructure/shared/SlideIndicator";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import type { StepProps } from "../../../libs/infrastructure/types";
import Button from "../../form/button/Button";
import { Icon } from "../../icons";
import { getStepStatus } from "../steps/helpers";
import { progressTransition } from "../steps/styles";
import useSteps from "../steps/useSteps";
import useStyles from "./styles";

const STATUS_TEXT = {
  pending: "Wizard.Status.Pending",
  "in-progress": "Wizard.Status.InProgress",
  completed: "Wizard.Status.Completed",
} as const;

const Wizard = <TData extends object>({
  data,
  title,
  description,
  steps,
  currentStep,
  onChange,
  onCompleted,
  validation,
  config,
  inDrawer = false,
  style,
  ...attributes
}: IProps<TData> & { inDrawer?: boolean }) => {
  // refs
  const _strip = useRef<ScrollViewInstance>(null);

  // states
  const [rects, setRects] = useState<Record<number, LayoutRectangle>>({});

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const reducedMotion = useReducedMotion();
  const t = useLocale(config?.locale, WizardTR, WizardEN);
  const { active, errors, goTo, isBlocked, reset, whenValid } = useSteps({
    count: steps.length,
    currentStep,
    onChange,
    validation,
  });

  // variables
  const current = steps[active];
  const isLast = active === steps.length - 1;
  const rect = rects[active];
  const progress = steps.length > 0 ? ((active + 1) / steps.length) * 100 : 0;

  // methods
  const complete = () =>
    whenValid(() => {
      reset();
      onCompleted?.();
    });

  const inject = (node: ReactNode) =>
    React.Children.map(node, (child) =>
      React.isValidElement(child) && typeof child.type !== "string"
        ? React.cloneElement(child as ReactElement<Record<string, unknown>>, {
            data,
            ...(validation ? { errors } : undefined),
          })
        : child,
    );

  const renderStep = (step: StepProps, index: number) => {
    const status = getStepStatus(active, index);
    const blocked = isBlocked(index);
    const icon =
      status === "completed" ? "CheckCircle" : (step.icon ?? (status === "pending" ? "Circle" : "DotsThree"));
    const color =
      status === "completed"
        ? theme.color.iconSuccess
        : status === "in-progress"
          ? theme.color.iconBrand
          : theme.color.iconTertiary;

    return (
      <Pressable
        key={step.key}
        accessibilityRole="button"
        accessibilityLabel={`${step.title}, ${t(STATUS_TEXT[status])}`}
        accessibilityState={{ selected: index === active, disabled: blocked }}
        disabled={blocked}
        onLayout={({ nativeEvent }) => setRects((previous) => ({ ...previous, [index]: nativeEvent.layout }))}
        onPress={() => goTo(index)}
        style={({ pressed }) => [styles.step, pressed ? styles.stepPressed : undefined]}
      >
        <Icon icon={icon} size={iconSize.md} color={color} />
        {index === active ? <Text style={styles.stepTitle}>{step.title}</Text> : null}
      </Pressable>
    );
  };

  // useEffects
  // Etkin adım şeritte görünür kalsın
  useEffect(() => {
    if (rect) _strip.current?.scrollTo({ x: Math.max(0, rect.x - space[56]), animated: !reducedMotion });
  }, [rect, reducedMotion]);

  // variables
  const content = (
    <View key={current?.key} style={styles.content}>
      <TextContent style={styles.text}>{current ? inject(current.content) : t("Wizard.Empty")}</TextContent>
    </View>
  );

  return (
    <View {...attributes} style={[styles.root, inDrawer ? styles.drawer : undefined, style]}>
      <View style={styles.bar}>
        <View style={[styles.intro, inDrawer ? styles.introDrawer : undefined]}>
          <Text accessibilityRole="header" style={styles.title}>
            {title ?? t("Wizard.Title")}
          </Text>
          {description ? <Text style={styles.description}>{description}</Text> : null}
        </View>
        {steps.length > 0 ? (
          <ScrollView
            ref={_strip}
            horizontal
            accessibilityLabel={t("Wizard.Steps")}
            showsHorizontalScrollIndicator={false}
            style={styles.steps}
            contentContainerStyle={styles.stepsContent}
          >
            {rect ? <SlideIndicator rect={rect} style={styles.indicator} /> : null}
            {steps.map(renderStep)}
          </ScrollView>
        ) : null}
      </View>

      <View style={styles.header}>
        <Text accessibilityLiveRegion="polite" style={styles.panelTitle}>
          {current?.title ?? title ?? t("Wizard.Title")}
        </Text>
        <View
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={t("Wizard.Progress")}
          accessibilityValue={{ min: 0, max: 100, now: Math.round(progress) }}
          style={styles.progress}
        >
          <View style={styles.track}>
            <Animated.View
              style={[styles.fill, { width: `${progress}%` }, reducedMotion ? undefined : progressTransition]}
            />
          </View>
          <Text style={styles.count}>
            {`${current ? active + 1 : 0}/${steps.length} ${t("Wizard.Title.Complete")}`}
          </Text>
        </View>
      </View>

      {inDrawer ? (
        <ScrollView keyboardShouldPersistTaps="handled" style={styles.scroll}>
          {content}
        </ScrollView>
      ) : (
        content
      )}

      {current ? (
        <View style={styles.footer}>
          {active > 0 ? (
            <Button variant="outlined" color="gray" onPress={() => goTo(active - 1)}>
              {t("Wizard.Button.Back")}
            </Button>
          ) : null}
          <Button onPress={isLast ? complete : () => goTo(active + 1)}>
            {t(isLast ? "Wizard.Button.Complete" : "Wizard.Button.NextStep")}
          </Button>
        </View>
      ) : null}
    </View>
  );
};

Wizard.displayName = "Wizard";
export default Wizard;
