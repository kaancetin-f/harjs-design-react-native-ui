import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Radio from ".";

test("grupta tek seçenek seçilir, seçili olana dokunmak bir şey yapmaz", async () => {
  const onChange = jest.fn();
  await render(
    <Radio.Group defaultValue="a" onChange={onChange}>
      <Radio value="a" label="A" />
      <Radio.Card value="b" title="B" />
    </Radio.Group>,
  );
  await fireEvent.press(screen.getByRole("radio", { name: "A" }));
  expect(onChange).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole("radio", { name: "B" }));
  expect(onChange).toHaveBeenCalledWith("b");
  expect(screen.getByRole("radio", { name: "A" })).not.toBeChecked();
  expect(screen.getByRole("radio", { name: "B" })).toBeChecked();
});

test("grupsuz radio da çalışır", async () => {
  await render(<Radio label="Tek" />);
  await fireEvent.press(screen.getByRole("radio"));
  expect(screen.getByRole("radio")).toBeChecked();
});

test("grubun değeri undefined olunca seçim kalkar", async () => {
  const group = (value?: string) => (
    <Radio.Group value={value} onChange={() => {}}>
      <Radio value="a" label="A" />
    </Radio.Group>
  );
  const { rerender } = await render(group());
  await fireEvent.press(screen.getByRole("radio", { name: "A" }));
  await rerender(group("a"));
  await rerender(group());
  expect(screen.getByRole("radio", { name: "A" })).not.toBeChecked();
});
