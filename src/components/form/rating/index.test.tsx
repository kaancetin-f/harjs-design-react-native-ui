import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Rating from ".";

const touch = (x: number) => ({ nativeEvent: { locationX: x, pageX: x } });
const control = () => screen.getByRole("adjustable");

test("parmak kalkınca puanı seçer, yeniden dokununca temizler", async () => {
  const onChange = jest.fn();
  await render(<Rating label="Hizmet" onChange={onChange} config={{ clear: true }} />);
  await fireEvent(control(), "responderGrant", touch(10));
  await fireEvent(control(), "responderMove", touch(60));
  expect(onChange).not.toHaveBeenCalled();
  await fireEvent(control(), "responderRelease", touch(60));
  expect(onChange).toHaveBeenLastCalledWith(3);
  await fireEvent(control(), "responderGrant", touch(60));
  await fireEvent(control(), "responderRelease", touch(60));
  expect(onChange).toHaveBeenLastCalledWith(0);
});

test("ekran okuyucu adımları yarım puanla ilerler", async () => {
  const onChange = jest.fn();
  await render(<Rating defaultValue={2} onChange={onChange} config={{ half: true }} />);
  await fireEvent(control(), "accessibilityAction", { nativeEvent: { actionName: "increment" } });
  expect(onChange).toHaveBeenCalledWith(2.5);
  expect(control()).toHaveAccessibilityValue({ now: 2.5, text: "5 üzerinden 2,5" });
});

test("readOnly puanı görsel olarak okutur", async () => {
  await render(<Rating readOnly label="Ortalama" value={4.3} />);
  expect(screen.getByLabelText("Ortalama: 5 üzerinden 4,3")).toBeTruthy();
});
