import { fireEvent, render, screen } from "@testing-library/react-native";
import React, { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { TextInput } from "react-native";
import { settle } from "../../../libs/infrastructure/shared/overlay/testing";
import Wizard from ".";

type Form = { name: string };
type FieldProps = { data?: { get: Partial<Form>; set: Dispatch<SetStateAction<Partial<Form>>> } };

const Field = ({ data }: FieldProps) => (
  <TextInput accessibilityLabel="name" value={data?.get.name ?? ""} onChangeText={(name) => data?.set({ name })} />
);
const steps = [
  { key: "a", title: "Profile", content: <Field /> },
  { key: "b", title: "Summary", content: "Done" },
];

const App = ({ onCompleted, drawer = false }: { onCompleted?: () => void; drawer?: boolean }) => {
  const [form, setForm] = useState<Partial<Form>>({});
  const [open, setOpen] = useState(true);
  const props = {
    data: { get: form, set: setForm },
    steps,
    onCompleted,
    validation: {
      data: { name: form.name ?? "" },
      rules: [{ step: 1, key: "name" as const, shape: [{ type: "required" as const, message: "Required" }] }],
    },
    config: { locale: "en" },
  };
  return drawer ? <Wizard.Drawer<Form> {...props} open={{ get: open, set: setOpen }} /> : <Wizard<Form> {...props} />;
};

test("gives data to the content, validates and completes", async () => {
  const onCompleted = jest.fn();
  await render(<App onCompleted={onCompleted} />);

  await fireEvent.press(screen.getByText("Next Step"));
  expect(screen.queryByText("Done")).toBeNull();

  await fireEvent.changeText(screen.getByLabelText("name"), "Ada");
  await fireEvent.press(screen.getByText("Next Step"));
  expect(screen.getByText("Done")).toBeTruthy();
  expect(screen.getByRole("progressbar")).toHaveAccessibilityValue({ now: 100 });

  await fireEvent.press(screen.getByText("Complete the Wizard"));
  expect(onCompleted).toHaveBeenCalledTimes(1);
  expect(screen.getByLabelText("name")).toBeTruthy();
});

test("Wizard.Drawer shows the wizard while open", async () => {
  await render(<App drawer />);
  await settle(300);
  expect(screen.getByText("Next Step")).toBeTruthy();
});
