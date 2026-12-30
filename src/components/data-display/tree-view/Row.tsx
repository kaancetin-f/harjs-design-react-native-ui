import React, { useState } from "react";
import type { ReactNode } from "react";
import { Animated, Pressable, View } from "react-native";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import { radius, space } from "../../../assets/tokens/primitives";
import { duration, ease } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import useReducedMotion from "../../../libs/core/application/hooks/useReducedMotion";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import useTransition from "../../../libs/core/application/hooks/useTransition";
import Motion from "../../../libs/infrastructure/shared/Motion";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import type { BorderRadiuses, Color } from "../../../libs/infrastructure/types";
import Spinner from "../../feedback/spinner";
import Checkbox from "../../form/checkbox/Control";
import { Icon } from "../../icons";
import type { ITreeViewConfig, TreeViewSize } from "./Props";
import useStyles, { CHECK_SIZE, ENTER_FROM, TREE_SIZE } from "./styles";

interface IRowProps {
  children: ReactNode;
  level: number;
  group: boolean;
  open: boolean;
  loading: boolean;
  disabled: boolean;
  selected: boolean;
  indeterminate: boolean;
  checkbox: boolean;
  /** Satıra dokunmak grubu açar; değilse seçer. */
  expands: boolean;
  /** Ağaçta grup varsa uç öğeler de ok genişliği kadar içeride başlar. */
  hasGroup: boolean;
  guide: boolean;
  animated: boolean;
  filled: boolean;
  size: TreeViewSize;
  color: Color;
  corner: BorderRadiuses;
  icons: ITreeViewConfig["icons"];
  /** Okun ve kutunun ekran okuyucu adları. */
  labels: { item: string; expander: string };
  onExpand: () => void;
  onSelect: () => void;
}

const Row: React.FC<IRowProps> = ({
  children,
  level,
  group,
  open,
  loading,
  disabled,
  selected,
  indeterminate,
  checkbox,
  expands,
  hasGroup,
  guide,
  animated,
  filled,
  size,
  color,
  corner,
  icons,
  labels,
  onExpand,
  onSelect,
}) => {
  // states
  const [pressed, setPressed] = useState(false);
  // Yalnız sonradan açılan satır animasyonla girer
  const [enters] = useState(animated);

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const tone = useTones().color[color];
  const reducedMotion = useReducedMotion();
  const turn = useTransition(open ? 1 : 0, {
    duration: duration[220],
    curve: ease.standard,
    animated: !reducedMotion,
  });

  // variables
  const metrics = TREE_SIZE[size];
  const highlighted = selected && !checkbox;
  const textColor = highlighted ? (filled ? tone.onSolid : tone.text) : theme.color.textPrimary;
  const iconColor = highlighted ? textColor : theme.color.iconSecondary;
  const checkState = { checked: indeterminate ? ("mixed" as const) : selected, disabled };
  // Yalnız grubu açan satır devre dışıyken de çalışır; içine bakılabilsin
  const locked = disabled && !expands;

  // refs
  const _rowStyle: StyleProp<ViewStyle>[] = [
    styles.row,
    {
      minHeight: metrics.height,
      paddingStart: metrics.px + level * metrics.step,
      paddingEnd: metrics.px,
      borderRadius: radius[corner],
    },
  ];
  if (highlighted) _rowStyle.push({ backgroundColor: filled ? tone.solid : tone.a12 });
  if (pressed) _rowStyle.push(highlighted && filled ? { backgroundColor: tone.solidPressed } : styles.rowPressed);

  const _textStyle: StyleProp<TextStyle>[] = [styles[size], styles.text, { color: textColor }];

  // methods
  const renderExpander = () => {
    if (loading) return <Spinner size="xs" label="" />;
    if (open && icons?.collapse) return icons.collapse;
    return (
      <Animated.View
        style={{
          transform: [
            {
              rotate: icons?.collapse
                ? "0deg"
                : turn.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "90deg"] }),
            },
          ],
        }}
      >
        {icons?.expand ?? <Icon icon="CaretRight" />}
      </Animated.View>
    );
  };

  return (
    <Motion
      visible
      appear={enters}
      animated={!reducedMotion}
      from={ENTER_FROM}
      duration={duration[220]}
      curve={ease.standard}
      style={_rowStyle}
    >
      {guide
        ? Array.from({ length: level }, (_, index) => (
            <View
              key={index}
              aria-hidden
              style={[styles.guide, { start: metrics.px + (index + 0.5) * metrics.step }]}
            />
          ))
        : null}

      <GraphicContext.Provider value={{ color: iconColor, size: metrics.icon }}>
        {group ? (
          <Pressable
            aria-hidden={expands}
            accessibilityRole="button"
            accessibilityLabel={labels.expander}
            accessibilityState={{ expanded: open, busy: loading }}
            hitSlop={{ top: metrics.py, bottom: metrics.py, left: metrics.px }}
            onPress={onExpand}
            style={[styles.expander, { width: metrics.step, height: metrics.step, marginEnd: metrics.gap }]}
          >
            {renderExpander()}
          </Pressable>
        ) : hasGroup ? (
          <View style={{ width: metrics.step, marginEnd: metrics.gap }} />
        ) : null}

        {checkbox ? (
          // Satırın kendisi işaretliyorsa kutu ekran okuyucuda ikinci kez okunmaz
          <Pressable
            aria-hidden={!expands}
            accessibilityRole="checkbox"
            accessibilityLabel={labels.item}
            accessibilityState={checkState}
            disabled={disabled}
            hitSlop={space[8]}
            onPress={onSelect}
            style={{ marginEnd: metrics.gap }}
          >
            <Checkbox
              type="checkbox"
              size={CHECK_SIZE[size]}
              color={color}
              checked={selected}
              indeterminate={indeterminate}
              disabled={disabled}
            />
          </Pressable>
        ) : null}

        <Pressable
          accessibilityRole={checkbox && !expands ? "checkbox" : "button"}
          accessibilityState={{
            ...(checkbox && !expands ? checkState : { selected: checkbox ? undefined : selected, disabled: locked }),
            expanded: expands ? open : undefined,
            busy: loading,
          }}
          disabled={locked}
          onPress={expands ? onExpand : onSelect}
          onPressIn={() => setPressed(true)}
          onPressOut={() => setPressed(false)}
          style={[
            styles.content,
            { minHeight: metrics.height, paddingVertical: metrics.py },
            disabled ? styles.disabled : undefined,
          ]}
        >
          <TextContent style={_textStyle}>{children}</TextContent>
        </Pressable>
      </GraphicContext.Provider>
    </Motion>
  );
};

Row.displayName = "TreeView.Row";
export default Row;
