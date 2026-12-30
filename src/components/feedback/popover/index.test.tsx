import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Popover from ".";
import { settle } from "../../../libs/infrastructure/shared/overlay/testing";
import Button from "../../form/button";

test("tetikleyicinin kendi onPress'i de çalışır, cevap verilince kapanır", async () => {
  const onPress = jest.fn();
  const onConfirm = jest.fn();
  await render(
    <Popover title="Arşivlensin mi?" onConfirm={onConfirm}>
      <Button onPress={onPress}>Arşivle</Button>
    </Popover>,
  );
  expect(screen.queryByText("Arşivlensin mi?")).toBeNull();
  await fireEvent.press(screen.getByRole("button", { name: "Arşivle" }));
  await settle();
  expect(onPress).toHaveBeenCalledTimes(1);
  await fireEvent.press(screen.getByRole("button", { name: "Evet" }));
  await settle(260);
  expect(onConfirm).toHaveBeenCalledWith(true);
  expect(screen.queryByText("Arşivlensin mi?")).toBeNull();
});

test("disabled tetikleyici paneli açmaz", async () => {
  await render(
    <Popover title="Panel">
      <Button disabled>Kapalı</Button>
    </Popover>,
  );
  await fireEvent.press(screen.getByRole("button"));
  await settle();
  expect(screen.queryByText("Panel")).toBeNull();
});
