import React, { useState } from "react";
import { Text } from "react-native";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { NotificationProvider } from "../../../libs/core/application/contexts";
import { useConfirm, useNotification } from "../../../libs/core/application/hooks";
import { settle } from "../../../libs/infrastructure/shared/overlay/testing";
import Button from "../../form/button";
import Modal from "../modal";

const Example = ({ onAnswer }: { onAnswer?: (value: boolean) => void }) => {
  const [open, setOpen] = useState(false);
  const notification = useNotification();
  const confirm = useConfirm();

  return (
    <>
      <Button onPress={() => setOpen(true)}>Aç</Button>
      <Button onPress={() => notification.success("Kaydedildi", { duration: 1200 })}>Bildir</Button>
      <Button onPress={() => notification.success("Kalıcı", { duration: 0 })}>Tut</Button>
      <Modal open={{ get: open, set: setOpen }}>
        <Text>Pencere</Text>
        <Button
          onPress={() => {
            void confirm.ask({ title: "Silinsin mi?", status: "delete", confirmText: "Sil" }).then(onAnswer);
          }}
        >
          Sor
        </Button>
      </Modal>
    </>
  );
};

const show = (props = {}) =>
  render(
    <NotificationProvider>
      <Example {...props} />
    </NotificationProvider>,
  );

test("bildirim süresi dolunca ya da kapatılınca kalkar", async () => {
  await show();
  await fireEvent.press(screen.getByRole("button", { name: "Bildir" }));
  expect(screen.getByText("Kaydedildi")).toBeTruthy();
  await settle(1400);
  expect(screen.queryByText("Kaydedildi")).toBeNull();

  await fireEvent.press(screen.getByRole("button", { name: "Tut" }));
  await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
  expect(screen.queryByText("Kalıcı")).toBeNull();
});

test("açık pencerenin içinden sorulan soru cevabı döner", async () => {
  const onAnswer = jest.fn();
  await show({ onAnswer });
  await fireEvent.press(screen.getByRole("button", { name: "Aç" }));
  await settle();
  await fireEvent.press(screen.getByRole("button", { name: "Sor" }));
  await settle();
  await fireEvent.press(screen.getByRole("button", { name: "Sil" }));
  await act(async () => undefined);
  expect(onAnswer).toHaveBeenCalledWith(true);
});

test("provider yoksa anlaşılır hata verir", async () => {
  const spy = jest.spyOn(console, "error").mockImplementation(() => undefined);
  await expect(render(<Example />)).rejects.toThrow("NotificationProvider");
  spy.mockRestore();
});

const Push = () => {
  const notification = useNotification();
  return (
    <>
      <Button
        onPress={() => {
          for (let index = 0; index < 6; index += 1) notification.success(`B${index}`, { duration: 0 });
        }}
      >
        Çok
      </Button>
      <Button onPress={() => notification.success("Yeni", { duration: 200 })}>Ekle</Button>
    </>
  );
};

const inScroll = (text: string) => {
  let node = screen.getByText(text).parent;
  while (node && node.type !== "RCTScrollView") node = node.parent;
  return node !== null;
};

test("açık yığına gelen bildirim bekler, dağılıp yeniden oluşan yığın kapalıdır", async () => {
  await render(
    <NotificationProvider>
      <Push />
    </NotificationProvider>,
  );
  await fireEvent.press(screen.getByRole("button", { name: "Çok" }));
  await fireEvent.press(screen.getByText("B5"));
  expect(inScroll("B5")).toBe(true);
  await fireEvent.press(screen.getByRole("button", { name: "Ekle" }));
  await settle(500);
  expect(screen.getByText("Yeni")).toBeTruthy();

  await fireEvent.press(screen.getAllByRole("button", { name: "Kapat" })[6]);
  await fireEvent.press(screen.getAllByRole("button", { name: "Kapat" })[0]);
  await fireEvent.press(screen.getByRole("button", { name: "Ekle" }));
  expect(inScroll("Yeni")).toBe(false);
});
