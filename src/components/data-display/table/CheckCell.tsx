import React from "react";
import { Pressable } from "react-native";
import Checkbox from "../../form/checkbox/Control";
import useStyles from "./styles";

interface ICheckCellProps {
  checked: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  label: string;
  onPress: () => void;
}

const CheckCell: React.FC<ICheckCellProps> = ({ checked, indeterminate = false, disabled = false, label, onPress }) => {
  // hooks
  const styles = useStyles();

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked: indeterminate ? "mixed" : checked, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={styles.check}
    >
      <Checkbox type="checkbox" size="sm" checked={checked} indeterminate={indeterminate} disabled={disabled} />
    </Pressable>
  );
};

CheckCell.displayName = "Table.CheckCell";
export default CheckCell;
