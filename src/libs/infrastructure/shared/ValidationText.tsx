import React from "react";
import { Text } from "react-native";
import createStyles, { textStyles } from "./createStyles";
import { type } from "./TYPE";

const useStyles = createStyles((theme) =>
  textStyles({ text: { ...type(theme, "caption-lg"), color: theme.color.textDanger } }),
);

/** Form alanının altındaki hata metni; belirdiğinde ekran okuyucu da okur. */
const ValidationText: React.FC<{ text?: string }> = ({ text }) => {
  // hooks
  const styles = useStyles();

  if (!text) return null;

  return (
    <Text accessibilityLiveRegion="polite" style={styles.text}>
      {text}
    </Text>
  );
};

ValidationText.displayName = "ValidationText";
export default ValidationText;
