import React, { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Modal from ".";
import type IProps from "./IProps";
import { settle } from "../../../libs/infrastructure/shared/overlay/testing";

const Example = (props: Partial<IProps>) => {
  const [open, setOpen] = useState(true);
  return (
    <Modal title="Profil" {...props} open={{ get: open, set: setOpen }}>
      İçerik
    </Modal>
  );
};
const backdrop = () => screen.getByTestId("har-overlay-backdrop", { includeHiddenElements: true });

test("kapatma düğmesi onClose çağırır ve pencereyi kaldırır", async () => {
  const onClose = jest.fn();
  await render(<Example onClose={onClose} />);
  await settle();
  expect(screen.getByText("İçerik")).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
  await settle(350);
  expect(onClose).toHaveBeenCalledTimes(1);
  expect(screen.queryByText("İçerik")).toBeNull();
});

test("dışarı dokunma kapatır, istenirse kapatmaz", async () => {
  const onClose = jest.fn();
  const { unmount } = await render(<Example onClose={onClose} disableCloseOnBackdrop />);
  await settle();
  await fireEvent.press(backdrop());
  expect(onClose).not.toHaveBeenCalled();
  await unmount();

  await render(<Example onClose={onClose} />);
  await settle();
  await fireEvent.press(backdrop());
  expect(onClose).toHaveBeenCalledTimes(1);
});
