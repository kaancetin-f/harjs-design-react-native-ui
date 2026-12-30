import { Typography } from "@harjs/react-native-ui";
import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

type SectionProps = { title: string; column?: boolean; children: ReactNode };

export default function Section({ title, column, children }: SectionProps) {
  return (
    <View style={styles.section}>
      <Typography.Title size="sm" color="gray">
        {title}
      </Typography.Title>
      <View style={column ? styles.column : styles.row}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 12 },
  row: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 12 },
  column: { gap: 12 },
});
