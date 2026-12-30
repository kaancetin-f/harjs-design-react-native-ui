import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Switch from ".";

test("durumunu bildirir ve disabled iken değişmez", async () => {
  const onChange = jest.fn();
  const { rerender } = await render(<Switch label="Bildirim" onChange={onChange} />);
  await fireEvent.press(screen.getByRole("switch", { name: "Bildirim" }));
  expect(onChange).toHaveBeenCalledWith(true);
  expect(screen.getByRole("switch")).toBeChecked();

  await rerender(<Switch label="Bildirim" disabled onChange={onChange} />);
  await fireEvent.press(screen.getByRole("switch"));
  expect(onChange).toHaveBeenCalledTimes(1);
});
