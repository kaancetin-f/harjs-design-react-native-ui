import { Badge, Calendar, Icon, Table, TreeView, Typography } from "@harjs/react-native-ui";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Section from "./Section";

type File = { id: string; name: string; remote?: boolean; locked?: boolean; subitems?: File[] };
type User = { id: string; name: string; role: string; age: number; active: boolean };

const FILES: File[] = [
  {
    id: "src",
    name: "src",
    subitems: [
      { id: "app", name: "App.tsx" },
      {
        id: "lib",
        name: "lib",
        subitems: [
          { id: "date", name: "date.ts" },
          { id: "secret", name: "secret.ts", locked: true },
        ],
      },
    ],
  },
  { id: "remote", name: "remote", remote: true },
  { id: "empty", name: "empty", subitems: [] },
  { id: "readme", name: "README.md" },
];

const NAMES = ["Ada", "Brian", "Cemre", "Deniz", "Emma", "Frank", "Gaye", "Hugo", "Irem", "Jonas", "Kaya", "Lena"];
const USERS: User[] = NAMES.map((name, index) => ({
  id: String(index + 1),
  name,
  role: index % 3 === 0 ? "Designer" : "Developer",
  age: 24 + ((index * 7) % 20),
  active: index % 4 !== 0,
}));

const today = (hour: number, minute = 0, shift = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + shift);
  date.setHours(hour, minute, 0, 0);
  return date;
};
const EVENTS = [
  { id: 1, title: "Stand-up", start: today(9), end: today(9, 30) },
  { id: 2, title: "Design review", start: today(10), end: today(12) },
  { id: 3, title: "Interview", start: today(11), end: today(12, 30) },
  { id: 4, title: "Release", start: today(14, 0, 1), end: today(16, 0, 1) },
];

const fileKey = (file: File) => file.id;
const isRemote = (file: File) => Boolean(file.remote);
const isLocked = (file: File) => Boolean(file.locked);
const load = () => new Promise<File[]>((resolve) => setTimeout(() => resolve([{ id: "r1", name: "loaded.ts" }]), 600));
const renderFile = (file: File, info: { group: boolean }) => (
  <>
    <Icon icon={info.group ? "FileTypeZip" : "File"} />
    {file.name}
  </>
);

export default function Data() {
  const [checked, setChecked] = useState<(string | number)[]>(["app"]);

  return (
    <View style={styles.page}>
      <Section title="Table" column>
        <Table
          title="Team"
          description="Scroll sideways to see every column."
          trackBy={(user) => user.id}
          data={USERS}
          columns={[
            { title: "Name", key: "name" },
            { title: "Role", key: "role" },
            { title: "Age", key: "age", config: { width: 96, alignContent: "right" } },
            {
              title: "Status",
              render: (user) => (
                <View>
                  <Badge
                    variant="surface"
                    color={user.active ? "green" : "gray"}
                    icon={{ element: <Icon icon={user.active ? "CheckCircle" : "Clock"} /> }}
                    text={user.active ? "Active" : "Away"}
                  />
                </View>
              ),
            },
          ]}
          selections={() => undefined}
          selectionDisabled={(user) => user.id === "3"}
          onRowPress={() => undefined}
          pagination={{ totalRecords: USERS.length, perPage: 5 }}
          config={{ locale: "en", isProperties: true, isStriped: true, globalSearch: true }}
        />
        <Table data={[] as User[]} columns={[{ title: "Name", key: "name" }]} config={{ locale: "en" }} />
      </Section>
      <Section title="Tree View" column>
        <TreeView
          data={FILES}
          itemKey={fileKey}
          renderItem={renderFile}
          itemLazy={isRemote}
          loadItems={load}
          itemDisabled={isLocked}
          defaultExpanded={["src", "lib", "empty"]}
          defaultValue="date"
          config={{ locale: "en", title: "Files", search: true, expandAll: true }}
        />
        <TreeView
          multiple
          data={FILES}
          itemKey={fileKey}
          renderItem={(file) => file.name}
          itemDisabled={isLocked}
          defaultExpanded
          value={checked}
          onChange={setChecked}
          config={{ locale: "en", checkbox: true }}
        />
        <Typography.Paragraph>{`Checked: ${checked.join(", ")}`}</Typography.Paragraph>
      </Section>
      <Section title="Calendar" column>
        {(["Day", "Week", "Month", "Year"] as const).map((view) => (
          <Calendar
            key={view}
            trackedBy="id"
            data={EVENTS}
            renderItem={(event) => event.title}
            defaultView={view}
            onEventPress={() => undefined}
            config={{ locale: "en" }}
          />
        ))}
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({ page: { gap: 24 } });
