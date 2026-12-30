import { fireEvent, render, screen } from "@testing-library/react-native";
import React from "react";
import Calendar from ".";

const data = [
  { id: 1, title: "Review", start: new Date(2026, 2, 5, 10), end: new Date(2026, 2, 5, 11) },
  { id: 2, title: "Release", start: new Date(2026, 2, 12, 14), end: new Date(2026, 2, 12, 15) },
];
const props = {
  trackedBy: "id" as const,
  data,
  renderItem: (event: { title: string }) => event.title,
  defaultDate: new Date(2026, 2, 5),
  config: { locale: "en" },
};

test("week: shows the events, moves by a week and opens a day", async () => {
  const onEventPress = jest.fn();
  const onViewChange = jest.fn();
  await render(<Calendar {...props} onEventPress={onEventPress} onViewChange={onViewChange} />);

  await fireEvent.press(screen.getByText("Review"));
  expect(onEventPress).toHaveBeenCalledWith(data[0], 0);

  await fireEvent.press(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByText("Release")).toBeTruthy();
  expect(screen.queryByText("Review")).toBeNull();

  await fireEvent.press(screen.getByRole("button", { name: "Thursday, March 12" }));
  expect(onViewChange).toHaveBeenCalledWith("Day");
});

test("month: lists the events of the pressed day", async () => {
  await render(<Calendar {...props} defaultView="Month" />);
  expect(screen.getByText("Review")).toBeTruthy();

  await fireEvent.press(screen.getByRole("button", { name: "March 12, 2026, 1 events" }));
  expect(screen.getByText("Release")).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: "March 13, 2026" }));
  expect(screen.getByText("No events on this day.")).toBeTruthy();
});

test("year: opens the pressed month; controlled view waits for the prop", async () => {
  const onViewChange = jest.fn();
  const onDateChange = jest.fn();
  await render(<Calendar {...props} view="Year" onViewChange={onViewChange} onDateChange={onDateChange} />);

  await fireEvent.press(screen.getByRole("button", { name: "June 2026" }));
  expect(onDateChange.mock.calls[0][0].getMonth()).toBe(5);
  expect(onViewChange).toHaveBeenCalledWith("Month");
  expect(screen.getByRole("button", { name: "June 2026" })).toBeTruthy();
});
