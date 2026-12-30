import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Chip from ".";

test("kaldırma düğmesi çipin adını taşır", async () => {
  const onDelete = jest.fn();
  await render(<Chip text="Tasarım" onDelete={onDelete} />);
  await fireEvent.press(screen.getByRole("button", { name: /Tasarım/ }));
  expect(onDelete).toHaveBeenCalledTimes(1);
});

test("onDelete yoksa düğme çizilmez", async () => {
  await render(<Chip text="Tasarım" />);
  expect(screen.queryByRole("button")).toBeNull();
});
