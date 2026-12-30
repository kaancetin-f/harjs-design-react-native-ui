import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { LoadingProvider } from "../../../libs/core/application/contexts";
import { useLoading } from "../../../libs/core/application/hooks";
import { settle } from "../../../libs/infrastructure/shared/overlay/testing";
import Button from "../../form/button";
import Modal from "../modal";

const Example = ({ set }: { set: () => void }) => {
  const { setIsLoading } = useLoading();
  return (
    <Modal open={{ get: true, set }} title="Profil">
      <Button onPress={() => setIsLoading((current) => !current)}>Yükle</Button>
    </Modal>
  );
};

const goBack = async () => {
  let node = screen.getByText("Profil", { includeHiddenElements: true }).parent;
  while (node && !node.props.onRequestClose) node = node.parent;
  await act(async () => node?.props.onRequestClose());
};

test("yükleme sürerken geri tuşu pencereyi kapatmaz, bitince kapatır", async () => {
  const set = jest.fn();
  await render(
    <LoadingProvider locale="en">
      <Example set={set} />
    </LoadingProvider>,
  );
  await settle();
  const button = screen.getByText("Yükle");
  await fireEvent.press(button);
  expect(screen.getByLabelText("Loading")).toBeTruthy();
  await goBack();
  expect(set).not.toHaveBeenCalled();
  await fireEvent.press(button);
  await goBack();
  expect(set).toHaveBeenCalled();
});
