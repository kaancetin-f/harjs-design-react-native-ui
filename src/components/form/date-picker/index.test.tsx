import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import DatePicker from ".";
import { settle } from "../../../libs/infrastructure/shared/overlay/testing";

const open = async (name: string) => {
  await fireEvent.press(screen.getByRole("button", { name }));
  await settle();
};
const press = (name: string) => fireEvent.press(screen.getByRole("button", { name }));

test("tek tarihte güne dokununca değer verilir ve panel kapanır", async () => {
  const onChange = jest.fn();
  await render(<DatePicker label="Doğum" defaultValue="2026-03-05" onChange={onChange} />);
  expect(screen.getByText("05.03.2026")).toBeTruthy();
  await open("Doğum");
  await press("Sonraki ay");
  await press("12 Nisan 2026");
  expect(onChange).toHaveBeenCalledWith("2026-04-12T00:00:00.000Z");
  await settle(350);
  expect(screen.queryByText("Nisan 2026")).toBeNull();
  expect(screen.getByText("12.04.2026")).toBeTruthy();
});

test("aralık başlangıçtan bitişe geçer, Tamam ile verilir", async () => {
  const onChange = jest.fn();
  await render(
    <DatePicker label="Dönem" multiple defaultValue={{ start: "2026-03-05", end: "2026-03-08" }} onChange={onChange} />,
  );
  await open("Dönem");
  await press("10 Mart 2026");
  expect(screen.getByRole("button", { name: "Tamam" }).props.accessibilityState.disabled).toBe(true);
  expect(screen.getByRole("button", { name: "9 Mart 2026" }).props.accessibilityState.disabled).toBe(true);
  await press("20 Mart 2026");
  expect(onChange).not.toHaveBeenCalled();
  await press("Tamam");
  expect(onChange).toHaveBeenCalledWith({ start: "2026-03-10T00:00:00.000Z", end: "2026-03-20T00:00:00.000Z" });
});

test("saat sınırdan önce seçilemez", async () => {
  const onChange = jest.fn();
  await render(<DatePicker label="Saat" min="10:30" onChange={onChange} config={{ isOnlyClock: true }} />);
  await open("Saat");
  expect(screen.getByRole("button", { name: "Saat 9" }).props.accessibilityState.disabled).toBe(true);
  await press("Saat 10");
  expect(screen.getByRole("button", { name: "Dakika 30" }).props.accessibilityState.selected).toBe(true);
  await press("Tamam");
  expect(onChange).toHaveBeenCalledWith("10:30");
});

test("yıl listesinden yıl seçilir, Temizle değeri boşaltır", async () => {
  const onChange = jest.fn();
  await render(<DatePicker label="Tarih" value="2026-03-05" onChange={onChange} />);
  await open("Tarih");
  await fireEvent.press(screen.getByText("Mart 2026"));
  await press("Önceki yıllar");
  await press("2010");
  expect(screen.getByText("Mart 2010")).toBeTruthy();
  await press("Temizle");
  expect(onChange).toHaveBeenCalledWith("");
});

test("değer undefined olunca alan boşalır", async () => {
  const field = (value?: string) => <DatePicker label="Gün" value={value} onChange={() => {}} />;
  const { rerender } = await render(field());
  await rerender(field("2026-12-15T00:00:00.000Z"));
  expect(screen.getByText("15.12.2026")).toBeTruthy();
  await rerender(field());
  expect(screen.queryByText("15.12.2026")).toBeNull();
});

test("sınırdan önceki kısayol seçilemez", async () => {
  const now = new Date();
  const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())).toISOString().slice(0, 10);
  await render(<DatePicker label="Gün" min={today} />);
  await open("Gün");
  expect(screen.getByRole("button", { name: "Dün" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Bugün" })).not.toBeDisabled();
});
