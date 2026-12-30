import React, { useState } from "react";
import { Text } from "react-native";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Drawer from ".";
import { settle } from "../../../libs/infrastructure/shared/overlay/testing";

const tabs = [
  { title: "Genel", content: "Genel içerik" },
  { title: "Gelişmiş", content: "Gelişmiş içerik" },
];

test.each(["left", "right", "bottom"] as const)("%s paneli sekmesini bildirerek kapanır", async (placement) => {
  const onClose = jest.fn();
  const Example = () => {
    const [open, setOpen] = useState(true);
    return <Drawer title="Ayarlar" placement={placement} tabs={tabs} onClose={onClose} open={{ get: open, set: setOpen }} />;
  };
  await render(<Example />);
  await settle();
  await fireEvent.press(screen.getByRole("tab", { name: "Gelişmiş" }));
  expect(screen.getByText("Gelişmiş içerik")).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
  await settle(350);
  expect(onClose).toHaveBeenCalledWith(1);
  expect(screen.queryByText("Ayarlar")).toBeNull();
});

test("doğrulama geçmeden kapanmaz ve hatayı içeriğe verir", async () => {
  const Content = ({ name, errors }: { name: string; errors?: { name?: string } }) => <Text>{errors?.name ?? `ad: ${name}`}</Text>;
  const Example = ({ name }: { name: string }) => {
    const [open, setOpen] = useState(true);
    return (
      <Drawer
        title="Profil"
        open={{ get: open, set: setOpen }}
        validation={{ data: { name }, rules: [{ key: "name", shape: [{ type: "required", message: "Ad zorunlu" }] }] }}
      >
        <Content name={name} />
      </Drawer>
    );
  };
  const { rerender } = await render(<Example name="" />);
  await settle();
  await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
  await settle(350);
  expect(screen.getByText("Ad zorunlu")).toBeTruthy();
  await rerender(<Example name="Ayşe" />);
  expect(screen.getByText("ad: Ayşe")).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
  await settle(350);
  expect(screen.queryByText("Profil")).toBeNull();
});
