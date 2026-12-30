import { Button, HarProvider, LoadingProvider, NotificationProvider, Tabs, Typography, useTheme } from "@harjs/react-native-ui";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import Basics from "./sections/Basics";
import Data from "./sections/Data";
import Display from "./sections/Display";
import Feedback from "./sections/Feedback";
import Form from "./sections/Form";
import Inputs from "./sections/Inputs";
import Layout from "./sections/Layout";
import Navigation from "./sections/Navigation";
import Pickers from "./sections/Pickers";
import Overlays from "./sections/Overlays";

const TABS = [
  { title: "Basics", content: <Basics /> },
  { title: "Layout", content: <Layout /> },
  { title: "Display", content: <Display /> },
  { title: "Feedback", content: <Feedback /> },
  { title: "Overlays", content: <Overlays /> },
  { title: "Form", content: <Form /> },
  { title: "Inputs", content: <Inputs /> },
  { title: "Pickers", content: <Pickers /> },
  { title: "Navigation", content: <Navigation /> },
  { title: "Data", content: <Data /> },
];

export default function App() {
  return (
    <SafeAreaProvider>
      <Root />
    </SafeAreaProvider>
  );
}

function Root() {
  const [dark, setDark] = useState(false);
  const insets = useSafeAreaInsets();

  return (
    <HarProvider theme={dark ? "dark" : "light"} insets={insets}>
      <LoadingProvider locale="en">
        <NotificationProvider locale="en">
          <Showcase dark={dark} onToggle={() => setDark((value) => !value)} />
        </NotificationProvider>
      </LoadingProvider>
    </HarProvider>
  );
}

function Showcase({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const { color } = useTheme();

  return (
    <ScrollView style={{ backgroundColor: color.backgroundDefault }} contentContainerStyle={styles.screen}>
      <StatusBar style={dark ? "light" : "dark"} />
      <View style={styles.header}>
        <Typography.Title size="2xl">HarJS</Typography.Title>
        <Button variant="outlined" color="gray" size="sm" onPress={onToggle}>
          {dark ? "Light" : "Dark"}
        </Button>
      </View>
      <Tabs tabs={TABS} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { gap: 24, padding: 20, paddingTop: Platform.OS === "web" ? 20 : 64, paddingBottom: 48 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
});
