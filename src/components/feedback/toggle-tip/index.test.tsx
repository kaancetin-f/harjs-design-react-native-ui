import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import ToggleTip from ".";
import { settle } from "../../../libs/infrastructure/shared/overlay/testing";

test("hazır bilgi düğmesi içeriği açar", async () => {
  const onOpenChange = jest.fn();
  await render(<ToggleTip content="KDV dahildir" onOpenChange={onOpenChange} config={{ arrow: true }} />);
  await fireEvent.press(screen.getByRole("button", { name: "Bilgiyi göster" }));
  await settle();
  expect(onOpenChange).toHaveBeenCalledWith(true);
  expect(screen.getByText("KDV dahildir")).toBeTruthy();
});
