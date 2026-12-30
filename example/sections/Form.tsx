import { Checkbox, Icon, Radio, Rating, SegmentedControl, Slider, Switch } from "@harjs/react-native-ui";
import { StyleSheet, View } from "react-native";
import Section from "./Section";

const SIZES = ["xs", "sm", "md"] as const;
const FACES = ["😞", "🙁", "😐", "🙂", "😍"];
const VIEWS = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

export default function Form() {
  return (
    <View style={styles.page}>
      <Section title="Checkbox">
        {SIZES.map((size) => (
          <Checkbox key={size} size={size} label={`Size ${size}`} defaultChecked />
        ))}
        <Checkbox label="Partial" indeterminate />
        <Checkbox label="Disabled" disabled defaultChecked />
        <Checkbox label="Outlined" variant="outlined" color="green" defaultChecked />
        <Checkbox label="Surface" variant="surface" color="purple" defaultChecked />
      </Section>

      <Section title="Checkbox.Group" column>
        <Checkbox.Group title="Notifications" columns={2} validation={{ text: "Choose at least one." }}>
          <Checkbox label="Email" description="Once a day" />
          <Checkbox label="SMS" />
          <Checkbox label="Push" defaultChecked />
        </Checkbox.Group>
      </Section>

      <Section title="Checkbox.Card" column>
        <Checkbox.Card title="Analytics" description="Usage reports of your team" defaultChecked />
        <Checkbox.Card title="Backups" description="Daily copies" variant="filled" color="blue" defaultChecked />
        <Checkbox.Card title="Audit log" description="Not in this plan" disabled />
      </Section>

      <Section title="Radio" column>
        <Radio.Group title="Plan" defaultValue="team">
          <Radio value="free" label="Free" />
          <Radio value="team" label="Team" description="Up to 20 people" />
          <Radio value="custom" label="Custom" disabled />
        </Radio.Group>
        <Radio.Group defaultValue="card" columns={2}>
          <Radio.Card value="card" title="Card" description="Visa, Troy" icon={<Icon icon="CreditCard" />} />
          <Radio.Card value="transfer" title="Transfer" description="1 to 2 days" icon={<Icon icon="Document" />} />
        </Radio.Group>
      </Section>

      <Section title="Switch">
        {SIZES.map((size) => (
          <Switch key={size} size={size} label={size} defaultChecked />
        ))}
        <Switch label="Surface" variant="surface" color="green" defaultChecked />
        <Switch
          label="Icons"
          size="md"
          icon={{ checked: <Icon icon="Check" />, unchecked: <Icon icon="X" /> }}
          defaultChecked
        />
        <Switch label="Disabled" disabled />
        <Switch label="Terms" description="Required to continue" validation={{ text: "Accept the terms." }} />
      </Section>

      <Section title="Segmented Control" column>
        <SegmentedControl options={VIEWS} defaultValue="week" />
        <SegmentedControl size="sm" options={[...VIEWS, { value: "year", label: "Year", disabled: true }]} />
        <SegmentedControl
          defaultValue="list"
          options={[
            { value: "list", icon: <Icon icon="ListBullets" />, label: "List" },
            { value: "grid", icon: <Icon icon="SquaresFour" />, label: "Grid" },
          ]}
        />
      </Section>

      <Section title="Rating" column>
        <Rating label="Service" defaultValue={3} color="yellow" config={{ clear: true, locale: "en" }} />
        <Rating size="lg" defaultValue={2.5} color="yellow" config={{ half: true, locale: "en" }} />
        <Rating readOnly value={4.3} size="sm" description="4.3 from 128 reviews" config={{ locale: "en" }} />
        <Rating
          defaultValue={4}
          size="lg"
          config={{ highlight: "single", icon: (item) => FACES[item - 1], locale: "en" }}
        />
      </Section>

      <Section title="Slider" column>
        <Slider
          label="Volume"
          defaultValue={40}
          config={{ showValue: true, locale: "en", thumb: { tooltip: true } }}
        />
        <Slider
          multiple
          label="Price"
          variant="filled"
          color="green"
          defaultValue={[20, 70]}
          config={{
            step: 5,
            showValue: true,
            locale: "en",
            format: (value) => `$${value}`,
            marks: [0, 25, 50, 75, 100].map((value) => ({ value, label: `$${value}` })),
          }}
        />
        <Slider label="Disabled" size="sm" disabled defaultValue={60} />
        <View style={styles.row}>
          <Slider
            orientation="vertical"
            defaultValue={30}
            accessibilityLabel="Zoom"
            config={{ marks: [0, 50, 100].map((value) => ({ value, label: `${value}%` })), locale: "en" }}
          />
          <Slider
            orientation="vertical"
            size="lg"
            color="orange"
            defaultValue={70}
            accessibilityLabel="Heat"
            config={{ thumb: { tooltip: true }, locale: "en" }}
          />
        </View>
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: 24 },
  row: { flexDirection: "row", gap: 48 },
});
