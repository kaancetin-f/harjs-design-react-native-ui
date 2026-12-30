import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Checkbox from ".";

test("kendi state'iyle açılıp kapanır, kontrollüyken prop'u bekler", async () => {
  const onChange = jest.fn();
  const { rerender } = await render(<Checkbox label="Onay" onChange={onChange} />);
  const box = () => screen.getByRole("checkbox", { name: "Onay" });
  await fireEvent.press(box());
  expect(onChange).toHaveBeenLastCalledWith(true);
  expect(box()).toBeChecked();

  await rerender(<Checkbox label="Onay" checked={false} onChange={onChange} />);
  await fireEvent.press(box());
  expect(box()).not.toBeChecked();
});

test("indeterminate kısmi durumu bildirir", async () => {
  await render(<Checkbox label="Hepsi" indeterminate />);
  expect(screen.getByRole("checkbox")).toBePartiallyChecked();
});

test("grup ayarları öğelere geçer, öğenin kendi prop'u önceliklidir", async () => {
  const onChange = jest.fn();
  await render(
    <Checkbox.Group title="Kanallar" disabled validation={{ text: "Seçim yapın" }}>
      <Checkbox label="SMS" onChange={onChange} />
      <Checkbox.Card title="E-posta" disabled={false} onChange={onChange} />
    </Checkbox.Group>,
  );
  await fireEvent.press(screen.getByRole("checkbox", { name: "SMS" }));
  expect(onChange).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole("checkbox", { name: "E-posta" }));
  expect(onChange).toHaveBeenCalledWith(true);
  expect(screen.getByText("Seçim yapın")).toBeTruthy();
});
