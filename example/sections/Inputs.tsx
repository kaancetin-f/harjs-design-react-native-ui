import { Button, Icon, Input, SearchField, Select } from "@harjs/react-native-ui";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Section from "./Section";

const CITIES = ["Ankara", "Antalya", "Bursa", "Eskişehir", "Isparta", "İstanbul", "İzmir", "Konya", "Samsun", "Trabzon"].map(
  (text, value) => ({ value, text }),
);
const CODES = [
  { value: "+90", text: "+90" },
  { value: "+1", text: "+1" },
  { value: "+49", text: "+49" },
];
type City = (typeof CITIES)[number] | { value: string | number | null; text: string };

export default function Inputs() {
  const [phone, setPhone] = useState({ option: "+90", value: "5320000000" });
  const [city, setCity] = useState<City | undefined>(CITIES[5]);
  const [cities, setCities] = useState<City[]>(CITIES.slice(0, 3));

  return (
    <View style={styles.page}>
      <Section title="Input" column>
        <Input label="Name" placeholder="Jane Doe" required />
        <Input placeholder="Floating label" defaultValue="Filled" />
        <Input label="Email" type="email" defaultValue="jane@" validation={{ text: "Enter a valid email address." }} />
        <Input label="Password" type="password" defaultValue="secret" config={{ locale: "en" }} />
        <Input placeholder="Disabled" disabled />
        <Input placeholder="Filled variant" variant="filled" />
        <Input placeholder="Dashed variant" variant="dashed" color="green" />
        <Input placeholder="With an icon">
          <Input.Icon position="start">
            <Icon icon="Envelope" />
          </Input.Icon>
        </Input>
        <Input placeholder="harjs.design">
          <Input.AddonBefore>https://</Input.AddonBefore>
          <Input.AddonAfter>
            <Button color="gray">Copy</Button>
          </Input.AddonAfter>
        </Input>
      </Section>

      <Section title="Sizes" column>
        {(["xs", "sm", "md", "lg", "xl", "2xl"] as const).map((size) => (
          <Input key={size} size={size} placeholder={`Size ${size}`} />
        ))}
      </Section>

      <Section title="Numbers" column>
        <Input.Decimal label="Decimal" defaultValue="12.5" />
        <Input.FormattedDecimal label="Amount" defaultValue={1234567.5} digits={{ minimum: 2, maximum: 2 }}>
          <Input.AddonAfter>TL</Input.AddonAfter>
        </Input.FormattedDecimal>
        <Input.Phone
          label="Phone"
          options={CODES}
          values={phone}
          onChangeText={(value) => setPhone({ ...phone, value })}
          onSelected={(option) => setPhone({ ...phone, option: String(option?.value ?? "+90") })}
        />
        <Input.Pin label="Code" character={6} defaultValue="123" />
      </Section>

      <Section title="Long text and tags" column>
        <Input.Textarea label="Note" placeholder="Write a note" />
        <Input.Tags
          label="Tags"
          defaultValue={["react-native", "design system", "tokens"]}
          placeholder="Add a tag"
          config={{ editable: true, locale: "en" }}
        />
      </Section>

      <Section title="Search Field" column>
        <SearchField placeholder="Search" size="sm" />
        <SearchField placeholder="Search" defaultValue="Button" />
        <SearchField placeholder="Search" size="lg" disabled />
      </Section>

      <Section title="Select" column>
        <Select label="City" options={CITIES} value={city} onChange={setCity} config={{ clear: true, locale: "en" }} />
        <Select label="Cities" multiple options={CITIES} value={cities} onChange={setCities} config={{ locale: "en" }} />
        <Select
          placeholder="Count"
          multiple
          selectionCount
          options={CITIES}
          value={cities}
          onChange={setCities}
          config={{ locale: "en" }}
        />
        <Select placeholder="Choose a city" options={CITIES} validation={{ text: "Choose a city." }} />
        <Select placeholder="Disabled" options={CITIES} disabled />
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({ page: { gap: 24 } });
