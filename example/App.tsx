import { Button, HarProvider, Icon, Spinner, Typography, useTheme } from "@harjs/react-native-ui";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import type { ReactNode } from "react";
import { Platform, ScrollView, StyleSheet, View } from "react-native";

const VARIANTS = ["filled", "outlined", "dashed", "borderless", "surface", "surface-borderless"] as const;
const COLORS = ["primary", "gray", "red", "blue", "green", "orange", "purple", "white"] as const;
const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
const STATUSES = ["primary", "secondary", "success", "warning", "danger", "information"] as const;

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <HarProvider theme={dark ? "dark" : "light"}>
      <Showcase dark={dark} onToggle={() => setDark((value) => !value)} />
    </HarProvider>
  );
}

function Showcase({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const { color } = useTheme();
  const [loading, setLoading] = useState(false);

  const save = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <ScrollView style={{ backgroundColor: color.backgroundDefault }} contentContainerStyle={styles.screen}>
      <StatusBar style={dark ? "light" : "dark"} />
      <View style={styles.header}>
        <Typography.Title size="2xl">HarJS</Typography.Title>
        <Button variant="outlined" color="gray" size="sm" onPress={onToggle}>
          {dark ? "Light" : "Dark"}
        </Button>
      </View>

      <Section title="Variants">
        {VARIANTS.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
      </Section>

      <Section title="Colors">
        {COLORS.map((name) => (
          <Button key={name} color={name} variant={name === "white" ? "outlined" : "filled"}>
            {name}
          </Button>
        ))}
      </Section>

      <Section title="Sizes">
        {SIZES.map((size) => (
          <Button key={size} size={size}>
            {size}
          </Button>
        ))}
      </Section>

      <Section title="Icons and states">
        <Button icon={{ element: <Icon icon="Add" /> }}>Add</Button>
        <Button color="gray" variant="outlined" icon={{ element: <Icon icon="ArrowRight" />, position: "end" }}>
          Next
        </Button>
        <Button shape="circle" accessibilityLabel="Add" icon={{ element: <Icon icon="Add" /> }} />
        <Button loading={loading} onPress={save}>
          {loading ? "Saving" : "Save"}
        </Button>
        <Button loading>Loading</Button>
        <Button disabled>Disabled</Button>
      </Section>
      <Button fullWidth size="lg">
        Full width
      </Button>

      <Section title="Spinner">
        {STATUSES.map((status) => (
          <Spinner key={status} status={status} size="lg" />
        ))}
      </Section>

      <Section title="Typography" column>
        {SIZES.map((size) => (
          <Typography.Title key={size} size={size}>
            {`Title ${size}`}
          </Typography.Title>
        ))}
        <Typography.Paragraph color="gray">
          Every value on this screen comes from the Figma tokens, in light and dark.
        </Typography.Paragraph>
        <Typography.Blockquote color="blue" cite="Design notes">
          One source of truth for every platform.
        </Typography.Blockquote>
        <View style={styles.row}>
          <Typography.Kbd>⌘</Typography.Kbd>
          <Typography.Kbd>K</Typography.Kbd>
          <Typography.Kbd color="green">Enter</Typography.Kbd>
        </View>
        <Typography.Code>{`import { Button } from "@harjs/react-native-ui";\n\n<Button onPress={save}>Save</Button>`}</Typography.Code>
      </Section>
    </ScrollView>
  );
}

function Section({ title, column, children }: { title: string; column?: boolean; children: ReactNode }) {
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
  screen: { gap: 24, padding: 20, paddingTop: Platform.OS === "web" ? 20 : 64, paddingBottom: 48 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  section: { gap: 12 },
  row: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 12 },
  column: { gap: 12 },
});
