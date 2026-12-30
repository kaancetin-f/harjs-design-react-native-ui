import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Select from ".";
import { settle } from "../../../libs/infrastructure/shared/overlay/testing";

const options = [
  { value: 1, text: "Ankara" },
  { value: 2, text: "İstanbul" },
  { value: 3, text: "Isparta" },
];

const openSheet = async (name = "Şehir") => {
  await fireEvent.press(screen.getByRole("combobox", { name }));
  await settle();
};

test("tekli seçim değeri verir ve listeyi kapatır", async () => {
  const onChange = jest.fn();
  await render(<Select label="Şehir" options={options} defaultValue={options[0]} onChange={onChange} />);
  await openSheet();
  await fireEvent.changeText(screen.getByLabelText("Ara..."), "ist");
  expect(screen.queryByRole("radio", { name: "Isparta" })).toBeNull();
  await fireEvent.press(screen.getByRole("radio", { name: "İstanbul" }));
  expect(onChange).toHaveBeenCalledWith(options[1]);
  await settle(350);
  expect(screen.queryByRole("radio")).toBeNull();
  expect(screen.getByText("İstanbul")).toBeTruthy();
});

test("çoklu seçimde liste açık kalır, tümü seçilir", async () => {
  const onChange = jest.fn();
  await render(<Select label="Şehir" multiple options={options} defaultValue={[]} onChange={onChange} />);
  await openSheet();
  await fireEvent.press(screen.getByRole("checkbox", { name: "Isparta" }));
  expect(onChange).toHaveBeenLastCalledWith([options[2]]);
  await fireEvent.press(screen.getByRole("checkbox", { name: "Tümünü Seç" }));
  expect(onChange).toHaveBeenLastCalledWith([options[2], options[0], options[1]]);
  await fireEvent.press(screen.getByRole("button", { name: "Tamam" }));
  await settle(350);
  expect(screen.queryByRole("checkbox")).toBeNull();
});

test("listede olmayan metin yeni seçenek olarak önerilir", async () => {
  const onCreate = jest.fn();
  await render(<Select label="Şehir" options={options} onCreate={onCreate} />);
  await openSheet();
  await fireEvent.changeText(screen.getByLabelText("Ara..."), "Bursa");
  await fireEvent.press(screen.getByText("Bursa"));
  expect(onCreate).toHaveBeenCalledWith({ value: "", text: "Bursa" });
});

test("temizleme ekran okuyucu eylemiyle de yapılır; readOnly alan açılmaz", async () => {
  const onChange = jest.fn();
  const { rerender } = await render(
    <Select label="Şehir" options={options} value={options[0]} onChange={onChange} config={{ clear: true }} />,
  );
  await fireEvent(screen.getByRole("combobox"), "accessibilityAction", { nativeEvent: { actionName: "clear" } });
  expect(onChange).toHaveBeenCalledWith(undefined);
  await rerender(<Select label="Şehir" options={options} value={options[0]} readOnly />);
  await openSheet();
  expect(screen.queryByRole("radio")).toBeNull();
});

test("yalnız onChange verilince seçim görünür, etiketin silme adı dile uyar", async () => {
  await render(<Select multiple label="Şehir" options={options} onChange={() => {}} config={{ locale: "en" }} />);
  await openSheet();
  await fireEvent.press(screen.getByRole("checkbox", { name: "Ankara" }));
  await fireEvent.press(screen.getByRole("button", { name: "Done" }));
  await settle();
  expect(screen.getByLabelText(/^(Delete|Remove), Ankara$/, { includeHiddenElements: true })).toBeTruthy();
});
