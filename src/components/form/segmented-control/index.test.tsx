import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import SegmentedControl from ".";

test("ilk etkin seçenekle başlar, disabled seçenek seçilmez", async () => {
  const onChange = jest.fn();
  await render(
    <SegmentedControl
      onChange={onChange}
      options={[
        { value: "a", label: "A", disabled: true },
        { value: "b", label: "B" },
        { value: "c", label: "C" },
      ]}
    />,
  );
  expect(screen.getByRole("radio", { name: "B" })).toBeChecked();
  await fireEvent.press(screen.getByRole("radio", { name: "A" }));
  expect(onChange).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole("radio", { name: "C" }));
  expect(onChange).toHaveBeenCalledWith("c");
  expect(screen.getByRole("radio", { name: "C" })).toBeChecked();
});
