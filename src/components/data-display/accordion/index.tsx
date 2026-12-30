import React, { useState } from "react";
import { Pressable, View } from "react-native";
import type IProps from "./IProps";
import useCleared from "../../../libs/core/application/hooks/useCleared";
import Collapse from "../../../libs/infrastructure/shared/Collapse";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import { toggleKey } from "./helpers";
import Indicator from "./Indicator";
import useStyles from "./styles";

const Accordion: React.FC<IProps> = ({
  items,
  multiple = true,
  value,
  defaultValue = [],
  onChange,
  config,
  style,
  ...attributes
}) => {
  // states
  const [uncontrolled, setUncontrolled] = useState<string[]>(defaultValue);

  // hooks
  const styles = useStyles();
  useCleared(value, () => setUncontrolled(defaultValue));

  // variables
  const open = value ?? uncontrolled;

  // methods
  const handleToggle = (key: string) => {
    const next = toggleKey(open, key, multiple);
    if (value === undefined) setUncontrolled(next);
    onChange?.(next);
  };

  return (
    <View {...attributes} style={style}>
      {items.map((item, index) => {
        const expanded = open.includes(item.key);

        return (
          <View key={item.key} style={index < items.length - 1 ? styles.divided : undefined}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded, disabled: Boolean(item.disabled) }}
              disabled={item.disabled}
              onPress={() => handleToggle(item.key)}
              style={({ pressed }) => [styles.header, pressed ? styles.pressed : undefined]}
            >
              <View style={styles.title}>
                <TextContent style={[styles.titleText, item.disabled ? styles.disabled : undefined]}>
                  {item.title}
                </TextContent>
              </View>
              <Indicator
                type={config?.indicator ?? "chevron"}
                open={expanded}
                color={styles.indicatorColor[item.disabled ? "disabled" : "default"]}
              />
            </Pressable>
            <Collapse open={expanded}>
              <View style={styles.panel}>
                <TextContent style={styles.content}>{item.content}</TextContent>
              </View>
            </Collapse>
          </View>
        );
      })}
    </View>
  );
};

Accordion.displayName = "Accordion";
export default Accordion;
