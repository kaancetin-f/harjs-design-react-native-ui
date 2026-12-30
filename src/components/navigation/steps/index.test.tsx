import { fireEvent, render, screen } from "@testing-library/react-native";
import React from "react";
import { Text } from "react-native";
import Steps from ".";

const steps = [
  { key: "a", title: "Cart", content: "First" },
  { key: "b", title: "Address", content: "Second" },
  { key: "c", title: "Payment", content: "Third" },
];
const Field = ({ errors }: { errors?: { name?: string } }) => <Text>{errors?.name ?? "clean"}</Text>;

test("moves with the buttons and by pressing a step", async () => {
  const onChange = jest.fn();
  await render(<Steps steps={steps} onChange={onChange} config={{ locale: "en" }} />);

  expect(screen.queryByText("Back")).toBeNull();
  await fireEvent.press(screen.getByText("Next"));
  expect(screen.getByText("Second")).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: /Payment/ }));
  expect(screen.getByText("Third")).toBeTruthy();
  expect(screen.queryByText("Next")).toBeNull();
  await fireEvent.press(screen.getByText("Back"));
  expect(onChange.mock.calls).toEqual([[1], [2], [1]]);
});

test("controlled step stays until the prop changes", async () => {
  const onChange = jest.fn();
  await render(<Steps steps={steps} currentStep={0} onChange={onChange} config={{ locale: "en" }} />);
  await fireEvent.press(screen.getByText("Next"));

  expect(onChange).toHaveBeenCalledWith(1);
  expect(screen.getByText("First")).toBeTruthy();
});

test("does not move while the step is invalid and gives the errors to the content", async () => {
  const form = [{ ...steps[0], content: <Field /> }, ...steps.slice(1)];
  const rules = [{ step: 1, key: "name" as const, shape: [{ type: "required" as const, message: "Required" }] }];
  const view = (name: string) => (
    <Steps steps={form} validation={{ data: { name }, rules }} config={{ locale: "en" }} />
  );
  const { rerender } = await render(view(""));

  await fireEvent.press(screen.getByText("Next"));
  expect(screen.getByText("Required")).toBeTruthy();
  expect(screen.getByRole("button", { name: /Payment/ })).toBeDisabled();

  await rerender(view("Ada"));
  await fireEvent.press(screen.getByText("Next"));
  expect(screen.getByText("Second")).toBeTruthy();
});

test("automatic steps hide the buttons and block pressing", async () => {
  await render(<Steps steps={steps} config={{ locale: "en", isAutomatic: true }} />);
  expect(screen.queryByText("Next")).toBeNull();
  expect(screen.getByRole("button", { name: /Address/ })).toBeDisabled();
});

test("a step takes a package icon name or your own element", async () => {
  const own = [{ ...steps[0], icon: <Text>★</Text> }, { ...steps[1], icon: "File" as const }, steps[2]];
  await render(<Steps steps={own} config={{ locale: "en" }} />);

  expect(screen.getByText("★", { includeHiddenElements: true })).toBeTruthy();
});
