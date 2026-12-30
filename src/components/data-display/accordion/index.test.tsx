import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Accordion from ".";

const items = [
  { key: "a", title: "Birinci", content: "İçerik A" },
  { key: "b", title: "İkinci", content: "İçerik B" },
  { key: "c", title: "Üçüncü", content: "İçerik C", disabled: true },
];
const header = (name: string) => screen.getByRole("button", { name });

test("tekli modda açılan öğe diğerini kapatır", async () => {
  const onChange = jest.fn();
  await render(<Accordion items={items} multiple={false} defaultValue={["a"]} onChange={onChange} />);
  await fireEvent.press(header("İkinci"));
  expect(onChange).toHaveBeenCalledWith(["b"]);
  expect(header("Birinci")).toBeCollapsed();
  expect(header("İkinci")).toBeExpanded();
});

test("controlled iken kendi kendine açılmaz, kapalı öğeye basılamaz", async () => {
  const onChange = jest.fn();
  await render(<Accordion items={items} value={[]} onChange={onChange} />);
  await fireEvent.press(header("Birinci"));
  expect(header("Birinci")).toBeCollapsed();
  await fireEvent.press(header("Üçüncü"));
  expect(onChange).toHaveBeenCalledTimes(1);
});
