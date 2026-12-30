import React, { createContext, useContext } from "react";
import type { ReactNode, Ref } from "react";
import { Pressable, Text, View } from "react-native";
import type { PressableInstance, PressableProps, StyleProp, TextStyle, ViewStyle } from "react-native";
import { radius, space } from "../../../assets/tokens/primitives";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import ValidationText from "../../../libs/infrastructure/shared/ValidationText";
import type {
  IBorderProps,
  IColorProps,
  ISizeProps,
  IValidationProps,
  IVariantProps,
} from "../../../libs/infrastructure/types/IGlobalProps";
import useStyles, { cornerStyle, FIELD_SIZE, fieldColors } from "./styles";

export type FieldProps = {
  /** Alanın üstünde sabit duran etiket. Verilmezse placeholder yüzen etiket olur. */
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
} & IVariantProps &
  IColorProps &
  IBorderProps &
  ISizeProps &
  IValidationProps;

type FrameProps = {
  /** Alan dolu; etiket verilmemişse placeholder çerçevenin üstüne çıkar. */
  filled: boolean;
  focused?: boolean;
  /** Metin eklenmemiş hata durumu (ör. etiket sayısı aşıldı). */
  invalid?: boolean;
  before?: ReactNode;
  after?: ReactNode;
  start?: ReactNode;
  end?: ReactNode;
  /** Verilirse alanın tamamı düğmedir (Select, Date Picker). */
  press?: PressableProps & { ref?: Ref<PressableInstance> };
  frameStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
} & FieldProps;

/** Bir Input ekinin içindeki alan (Phone'daki ülke kodu), ekin birleşen kenarını köşesiz çizer. */
export const AddonContext = createContext<"before" | "after" | undefined>(undefined);

/** Zorunluluk işareti: required verilmişse ya da validation tanımlıysa görünür. */
export const isRequired = ({ required, validation }: Pick<FieldProps, "required" | "validation">) =>
  Boolean(required) || Boolean(validation);

/** Input, Textarea, Tags, Select ve Date Picker'ın ortak çerçevesi. */
const Field: React.FC<FrameProps> = ({
  label,
  placeholder,
  required,
  disabled = false,
  variant = "outlined",
  color = "gray",
  border = { radius: "4" },
  size = "md",
  validation,
  filled,
  focused = false,
  invalid = false,
  before,
  after,
  start,
  end,
  press,
  frameStyle,
  style,
  children,
}) => {
  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const tones = useTones();
  const addon = useContext(AddonContext);

  // variables
  const metrics = FIELD_SIZE[size];
  const failed = invalid || Boolean(validation?.text);
  const colors = fieldColors(variant, color, { focused, disabled, invalid: failed }, tones.color[color], theme);
  const mark = isRequired({ required, validation }) ? (
    <Text aria-hidden style={styles.required}>
      {" *"}
    </Text>
  ) : null;

  // refs
  const _frameStyle: StyleProp<ViewStyle>[] = [
    styles.frame,
    {
      minHeight: metrics.height,
      paddingHorizontal: metrics.px,
      backgroundColor: colors.background,
      borderColor: colors.border,
      outlineColor: colors.ring,
    },
    cornerStyle(radius[border.radius], {
      left: Boolean(before) || addon === "after",
      right: Boolean(after) || addon === "before",
    }),
  ];
  if (variant === "dashed") _frameStyle.push(styles.dashed);
  if (focused) _frameStyle.push(styles.raised);
  _frameStyle.push(frameStyle);

  const _floatingStyle: StyleProp<TextStyle>[] = [styles.floatingText];
  if (failed) _floatingStyle.push(styles.invalidText);

  // variables
  const content = (
    <GraphicContext.Provider
      value={{ color: disabled ? theme.color.iconDisabled : theme.color.iconSecondary, size: metrics.icon }}
    >
      {start}
      {children}
      {end}
      {!label && placeholder && filled ? (
        <View pointerEvents="none" style={[styles.floating, { start: metrics.px - space[4] }]}>
          <Text numberOfLines={1} style={_floatingStyle}>
            {placeholder}
            {mark}
          </Text>
        </View>
      ) : null}
    </GraphicContext.Provider>
  );

  return (
    <View style={[addon ? undefined : styles.root, style]}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {mark}
        </Text>
      ) : null}
      <View style={styles.row}>
        {before}
        {press ? (
          <Pressable {...press} disabled={disabled} style={_frameStyle}>
            {content}
          </Pressable>
        ) : (
          <View style={_frameStyle}>{content}</View>
        )}
        {after}
      </View>
      <ValidationText text={validation?.text} />
    </View>
  );
};

Field.displayName = "Input.Field";
export default Field;
