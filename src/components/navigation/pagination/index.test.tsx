import { fireEvent, render, screen } from "@testing-library/react-native";
import React from "react";
import Pagination from ".";

const config = { locale: "en" };
const wide = { nativeEvent: { layout: { x: 0, y: 0, width: 800, height: 40 } } };

test("compact: moves to the neighbours and stops at the ends", async () => {
  const onChange = jest.fn();
  await render(<Pagination currentPage={1} totalRecords={30} onChange={onChange} config={config} />);

  expect(screen.getByText("1 / 3")).toBeTruthy();
  expect(screen.getByRole("button", { name: /previous/i })).toBeDisabled();
  await fireEvent.press(screen.getByRole("button", { name: /next/i }));
  expect(onChange).toHaveBeenCalledWith(2, 10);
});

test("wide: shows the page numbers and marks the current one", async () => {
  const onChange = jest.fn();
  await render(<Pagination testID="p" currentPage={2} totalRecords={30} onChange={onChange} config={config} />);
  await fireEvent(screen.getByTestId("p"), "layout", wide);

  await fireEvent.press(screen.getByText("3"));
  await fireEvent.press(screen.getByText("2"));
  expect(onChange.mock.calls).toEqual([[3, 10]]);
});

test("quick jumper goes to a valid page once and restores the rest", async () => {
  const onChange = jest.fn();
  await render(<Pagination currentPage={1} totalRecords={30} showQuickJumper onChange={onChange} config={config} />);
  const input = screen.getByDisplayValue("1");

  await fireEvent.changeText(input, "3");
  await fireEvent(input, "submitEditing");
  await fireEvent(input, "blur");
  expect(onChange.mock.calls).toEqual([[3, 10]]);

  await fireEvent.changeText(input, "abc");
  await fireEvent(input, "submitEditing");
  expect(screen.getByDisplayValue("1")).toBeTruthy();
});

test("uncontrolled: starts at defaultCurrent and moves by itself", async () => {
  await render(<Pagination defaultCurrent={2} totalRecords={30} config={config} />);
  expect(screen.getByText("2 / 3")).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: /next/i }));
  expect(screen.getByText("3 / 3")).toBeTruthy();
});
