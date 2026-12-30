import {
  Accordion,
  Avatar,
  Badge,
  Button,
  Chip,
  EmptyState,
  Icon,
  Pie,
  Tabs,
  Timeline,
  Typography,
} from "@harjs/react-native-ui";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Section from "./Section";

const TAB_VARIANTS = ["underline", "pill", "segmented", "folder", "minimal"] as const;
const COLORS = ["primary", "gray", "red", "green", "orange"] as const;
const NAMES = ["Ayşe Yılmaz", "Can Demir", "Elif Kaya", "Mert Aksoy", "Zeynep Ak"];

export default function Display() {
  const [chips, setChips] = useState(["Design", "Mobile", "Research"]);

  return (
    <View style={styles.sections}>
      <Section title="Avatar">
        <Avatar name="Ayşe Yılmaz" size="sm" status="online" />
        <Avatar name="Can Demir" color="primary" status="away" />
        <Avatar size="lg" status="busy" />
        <Avatar.Group max={3} size="lg">
          {NAMES.map((name) => (
            <Avatar key={name} name={name} />
          ))}
        </Avatar.Group>
      </Section>

      <Section title="Badge">
        <Badge count={5}>
          <Avatar name="Elif Kaya" size="lg" />
        </Badge>
        <Badge count={120} status="danger">
          <Button variant="outlined" color="gray">
            Inbox
          </Button>
        </Badge>
        <Badge dot status="success" text="Online" />
        <Badge status="warning" text="Pending" />
        <Badge icon={{ element: <Icon icon="CheckCircle" /> }} status="success" text="Paid" />
      </Section>

      <Section title="Chip">
        {COLORS.map((color) => (
          <Chip key={color} text={color} color={color} variant="surface" />
        ))}
        {chips.map((text) => (
          <Chip
            key={text}
            text={text}
            variant="outlined"
            config={{ locale: "en" }}
            onDelete={() => setChips((current) => current.filter((chip) => chip !== text))}
          />
        ))}
      </Section>

      <Section title="Tabs" column>
        {TAB_VARIANTS.map((variant) => (
          <Tabs
            key={variant}
            variant={variant}
            tabs={[
              { title: "Overview", content: `${variant}: overview` },
              { title: "Activity", content: `${variant}: activity`, icon: { element: <Icon icon="Info" /> } },
              { title: "Billing", content: "", disabled: true },
            ]}
          />
        ))}
        <Tabs
          orientation="vertical"
          tabs={[
            { title: "Profile", content: "Name, photo and language." },
            { title: "Security", content: "Password and devices." },
          ]}
        />
      </Section>

      <Section title="Accordion" column>
        <Accordion
          defaultValue={["shipping"]}
          items={[
            { key: "shipping", title: "How long does shipping take?", content: "Two to four working days." },
            { key: "returns", title: "Can I return an item?", content: "Within 30 days, free of charge." },
            { key: "gift", title: "Do you wrap gifts?", content: "", disabled: true },
          ]}
        />
        <Accordion
          multiple={false}
          config={{ indicator: "plus-minus" }}
          items={[
            { key: "a", title: "Plus and minus", content: "Only one item stays open." },
            { key: "b", title: "Second item", content: "Opening this closes the first." },
          ]}
        />
      </Section>

      <Section title="Timeline" column>
        <Timeline>
          <Timeline.Item title="Order placed" description="29 December, 14:05" />
          <Timeline.Item title="Packed" description="30 December, 09:20" color="green" />
          <Timeline.Item title="On the way" color="gray" config={{ connector: { type: "dashed" } }}>
            <Typography.Paragraph>The courier will call before arriving.</Typography.Paragraph>
          </Timeline.Item>
          <Timeline.Item title="Delivered" color="gray" />
        </Timeline>
        <Timeline variant="surface" size="lg">
          <Timeline.Item title="Draft" opposite="09:00" indicator={<Icon icon="Add" />} />
          <Timeline.Item title="Review" opposite="11:30" indicator="2" />
          <Timeline.Item title="Published" opposite="16:45" indicator={<Icon icon="CheckCircle" />} color="green" />
        </Timeline>
        <Timeline config={{ side: "alternate" }}>
          <Timeline.Item title="2024" description="First sketch" />
          <Timeline.Item title="2025" description="Web release" />
          <Timeline.Item title="2026" description="Mobile release" />
        </Timeline>
      </Section>

      <Section title="Empty State" column>
        <EmptyState
          title="No messages yet"
          description="New messages will appear here."
          action={<Button size="sm">Write a message</Button>}
        />
        <EmptyState illustration="search" title="No results" description="Try another word." />
      </Section>

      <Section title="Pie" column>
        <Pie
          title="Traffic"
          size={160}
          data={[
            { text: "Search", value: 52 },
            { text: "Direct", value: 31 },
            { text: "Social", value: 17 },
          ]}
        />
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({ sections: { gap: 24 } });
