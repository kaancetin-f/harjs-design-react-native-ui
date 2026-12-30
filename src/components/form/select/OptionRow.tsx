import React, { memo } from "react";
import type { ReactNode } from "react";
import { Pressable } from "react-native";
import type { StyleProp, TextStyle } from "react-native";
import TextContent from "../../../libs/infrastructure/shared/TextContent";
import { Icon } from "../../icons";
import Control from "../checkbox/Control";
import useStyles from "./styles";

type OptionRowProps = { children: ReactNode; selected: boolean; multiple?: boolean; onPress: () => void };

/** Listedeki bir seçenek: çoklu seçimde kutu, tekli seçimde seçili satırda onay işareti. */
const OptionRow: React.FC<OptionRowProps> = ({ children, selected, multiple, onPress }) => {
  // hooks
  const styles = useStyles();

  // refs
  const _textStyle: StyleProp<TextStyle>[] = [styles.optionText];
  if (selected) _textStyle.push(styles.optionTextSelected);

  return (
    <Pressable
      accessibilityRole={multiple ? "checkbox" : "radio"}
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.option,
        selected ? styles.optionSelected : undefined,
        pressed ? styles.optionPressed : undefined,
      ]}
    >
      {multiple ? <Control type="checkbox" checked={selected} /> : null}
      <TextContent style={_textStyle}>{children}</TextContent>
      {!multiple && selected ? <Icon icon="Check" /> : null}
    </Pressable>
  );
};

OptionRow.displayName = "Select.OptionRow";
export default memo(OptionRow);
