import { Button, Input, Pagination, Steps, Wizard } from "@harjs/react-native-ui";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Section from "./Section";

type Profile = { name: string; email: string };
type FieldProps = {
  data?: { get: Partial<Profile>; set: React.Dispatch<React.SetStateAction<Partial<Profile>>> };
  errors?: Partial<Record<keyof Profile, string>>;
};

const STEPS = [
  { key: "cart", title: "Cart", description: "2 items", content: "Your items." },
  { key: "address", title: "Address", content: "Where should we send it?" },
  { key: "payment", title: "Payment", content: "Card details." },
];

const Name = ({ data, errors }: FieldProps) => (
  <Input
    label="Name"
    value={data?.get.name ?? ""}
    onChangeText={(name) => data?.set((previous) => ({ ...previous, name }))}
    validation={{ text: errors?.name }}
  />
);

const Email = ({ data, errors }: FieldProps) => (
  <Input
    label="E-mail"
    value={data?.get.email ?? ""}
    onChangeText={(email) => data?.set((previous) => ({ ...previous, email }))}
    validation={{ text: errors?.email }}
  />
);

const WIZARD_STEPS = [
  { key: "name", title: "Profile", content: <Name /> },
  { key: "email", title: "Contact", content: <Email /> },
  { key: "done", title: "Summary", content: "Everything is ready." },
];

export default function Navigation() {
  const [page, setPage] = useState({ current: 3, perPage: 10 });
  const [profile, setProfile] = useState<Partial<Profile>>({});
  const [open, setOpen] = useState(false);
  const data = { get: profile, set: setProfile };
  const validation = {
    data: { name: profile.name ?? "", email: profile.email ?? "" },
    rules: [
      { step: 1, key: "name" as const, shape: [{ type: "required" as const, message: "Enter a name." }] },
      { step: 2, key: "email" as const, shape: [{ type: "email" as const, message: "Enter a valid e-mail." }] },
    ],
  };

  return (
    <View style={styles.page}>
      <Section title="Pagination" column>
        <Pagination
          currentPage={page.current}
          perPage={page.perPage}
          totalRecords={94}
          onChange={(current, perPage) => setPage({ current, perPage })}
          config={{ locale: "en" }}
        />
        <Pagination
          currentPage={page.current}
          perPage={page.perPage}
          totalRecords={94}
          showQuickJumper
          onChange={(current, perPage) => setPage({ current, perPage })}
          config={{ locale: "en" }}
        />
        <Pagination currentPage={1} totalRecords={40} loading onChange={() => undefined} config={{ locale: "en" }} />
      </Section>
      <Section title="Steps" column>
        <Steps steps={STEPS} config={{ locale: "en" }} />
        <Steps steps={STEPS} variant="vertical" config={{ locale: "en", theme: { completed: "green" } }} />
        <Steps
          steps={STEPS.map((step) => ({ ...step, icon: "Document" as const }))}
          config={{ locale: "en", header: true }}
        />
      </Section>
      <Section title="Wizard" column>
        <Wizard<Profile>
          title="New account"
          description="Three short steps."
          data={data}
          steps={WIZARD_STEPS}
          validation={validation}
          config={{ locale: "en" }}
        />
        <Button variant="outlined" onPress={() => setOpen(true)}>
          Open in a drawer
        </Button>
        <Wizard.Drawer<Profile>
          open={{ get: open, set: setOpen }}
          title="New account"
          data={data}
          steps={WIZARD_STEPS}
          validation={validation}
          onCompleted={() => setOpen(false)}
          config={{ locale: "en" }}
        />
        <Text style={styles.hidden}>{JSON.stringify(profile)}</Text>
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({ page: { gap: 24 }, hidden: { display: "none" } });
