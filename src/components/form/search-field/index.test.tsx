import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import SearchField from ".";

test("temizle düğmesi yalnız metin varken görünür", async () => {
  const onChange = jest.fn();
  const onClear = jest.fn();
  await render(<SearchField onChange={onChange} onClear={onClear} />);
  expect(screen.queryByRole("button")).toBeNull();
  await fireEvent.changeText(screen.getByLabelText("Ara"), "düğme");
  expect(onChange).toHaveBeenLastCalledWith("düğme");
  await fireEvent.press(screen.getByRole("button", { name: "Aramayı temizle" }));
  expect(onChange).toHaveBeenLastCalledWith("");
  expect(onClear).toHaveBeenCalledTimes(1);
});
