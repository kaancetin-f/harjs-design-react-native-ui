import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Tabs from ".";

const tabs = [
  { title: "Genel", content: "Genel içerik" },
  { title: "Etkinlik", content: "Etkinlik içeriği", config: { canBeClosed: true } },
  { title: "Fatura", content: "Fatura içeriği", disabled: true },
];

test("sekmeye basınca içeriği değişir", async () => {
  const onChange = jest.fn();
  await render(<Tabs tabs={tabs} onChange={onChange} />);
  expect(screen.getByRole("tab", { name: "Genel" })).toBeSelected();
  await fireEvent.press(screen.getByRole("tab", { name: "Etkinlik" }));
  expect(screen.getByText("Etkinlik içeriği")).toBeTruthy();
  expect(onChange).toHaveBeenCalledWith(1);
  await fireEvent.press(screen.getByRole("tab", { name: "Fatura" }));
  expect(onChange).toHaveBeenCalledTimes(1);
});

test("kapatma düğmesi sekmeyi seçmeden onClose çağırır", async () => {
  const onChange = jest.fn();
  const onClose = jest.fn();
  await render(<Tabs tabs={tabs} onChange={onChange} onClose={onClose} />);
  await fireEvent.press(screen.getByRole("button", { name: "Etkinlik sekmesini kapat" }));
  expect(onClose).toHaveBeenCalledWith(1);
  expect(onChange).not.toHaveBeenCalled();
});

test("sekmeler azalınca son sekmeye çekilir", async () => {
  await render(<Tabs tabs={tabs.slice(0, 1)} defaultActiveTab={2} />);
  expect(screen.getByText("Genel içerik")).toBeTruthy();
});
