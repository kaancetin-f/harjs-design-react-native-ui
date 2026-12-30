import React, { createContext } from "react";
import { View } from "react-native";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import { space } from "../../../../assets/tokens/primitives";
import { viewStyles } from "../../../../libs/infrastructure/shared/createStyles";
import ValidationText from "../../../../libs/infrastructure/shared/ValidationText";
import type { IChildrenProps, IValidationProps } from "../../../../libs/infrastructure/types/IGlobalProps";
import Title from "../../../data-display/typography/title/Title";

/** Sütunlu yerleşimde kart genişliğini sütundan alır; en az genişlik uygulanırsa dar ekranda taşardı. */
export const ColumnsContext = createContext(false);

type LayoutProps = {
  title?: string;
  columns?: number;
  orientation?: "horizontal" | "vertical";
  style?: StyleProp<ViewStyle>;
} & IChildrenProps &
  IValidationProps &
  Omit<ViewProps, "children" | "style">;

const styles = viewStyles({
  root: { gap: space[16] },
  list: { gap: space[12] },
  horizontal: { flexDirection: "row", flexWrap: "wrap" },
  row: { flexDirection: "row", gap: space[12] },
  column: { flex: 1 },
});

/** Checkbox.Group ve Radio.Group'un ortak yerleşimi. */
const Layout: React.FC<LayoutProps> = ({
  title,
  columns,
  orientation = "vertical",
  validation,
  children,
  style,
  ...attributes
}) => {
  // variables
  const items = React.Children.toArray(children);
  const rows = columns
    ? Array.from({ length: Math.ceil(items.length / columns) }, (_, row) =>
        Array.from({ length: columns }, (_, column) => items[row * columns + column]),
      )
    : [];

  return (
    <View accessibilityLabel={title} {...attributes} style={[styles.root, style]}>
      {title ? <Title size="md">{title}</Title> : null}
      {columns ? (
        <ColumnsContext.Provider value>
          <View style={styles.list}>
            {rows.map((row, index) => (
              // Boş hücreler de yer tutar; son satırın öğeleri genişlemez
              <View key={index} style={styles.row}>
                {row.map((item, column) => (
                  <View key={column} style={styles.column}>
                    {item}
                  </View>
                ))}
              </View>
            ))}
          </View>
        </ColumnsContext.Provider>
      ) : (
        <View style={[styles.list, orientation === "horizontal" ? styles.horizontal : undefined]}>{items}</View>
      )}
      <ValidationText text={validation?.text} />
    </View>
  );
};

Layout.displayName = "Checkbox.GroupLayout";
export default Layout;
