import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Button from ".";
import { settle } from "../../../libs/infrastructure/shared/overlay/testing";

test("Button.Action seçilen öğeyi çalıştırır ve menüyü kapatır", async () => {
  const onPress = jest.fn();
  await render(
    <Button.Action accessibilityLabel="Diğer">
      <Button onPress={onPress}>Düzenle</Button>
      <Button disabled>Sil</Button>
    </Button.Action>,
  );
  await fireEvent.press(screen.getByRole("button", { name: "Diğer" }));
  await settle();
  expect(screen.getByRole("menuitem", { name: "Sil" })).toBeDisabled();
  await fireEvent.press(screen.getByRole("menuitem", { name: "Düzenle" }));
  await settle();
  expect(onPress).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("menuitem")).toBeNull();
});

test("Button.Split ana düğmesi menüyü açmaz", async () => {
  const onPress = jest.fn();
  await render(
    <Button.Split onPress={onPress} config={{ menuLabel: "Seçenekler" }}>
      Kaydet
      <Button>Taslak</Button>
    </Button.Split>,
  );
  await fireEvent.press(screen.getByRole("button", { name: "Kaydet" }));
  expect(onPress).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("menuitem")).toBeNull();
  await fireEvent.press(screen.getByRole("button", { name: "Seçenekler" }));
  await settle();
  expect(screen.getByRole("menuitem", { name: "Taslak" })).toBeTruthy();
});

test("menü düğmelerinin varsayılan adı vardır", async () => {
  await render(
    <>
      <Button.Action>
        <Button>Düzenle</Button>
      </Button.Action>
      <Button.Split config={{ locale: "en" }}>
        Save
        <Button>Draft</Button>
      </Button.Split>
    </>,
  );
  expect(screen.getByRole("button", { name: "Diğer işlemler" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "More actions" })).toBeTruthy();
});
