import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Slider from ".";

const at = (x: number) => ({ nativeEvent: { locationX: x, locationY: 0, pageX: x, pageY: 0 } });
/** 20'lik tutamakla ray 200 birim: her birim yarım puan. */
const setup = async (node: React.ReactElement) => {
  const view = await render(node);
  const control = screen.getAllByRole("adjustable")[0].parent!.parent!;
  await fireEvent(control, "layout", { nativeEvent: { layout: { width: 220, height: 20, x: 0, y: 0 } } });
  return { ...view, control };
};

test("raya dokunma parmak kalkınca, sürükleme anında işlenir", async () => {
  const onChange = jest.fn();
  const onChangeEnd = jest.fn();
  const { control } = await setup(<Slider label="Ses" onChange={onChange} onChangeEnd={onChangeEnd} />);
  await fireEvent(control, "responderGrant", at(110));
  expect(onChange).not.toHaveBeenCalled();
  await fireEvent(control, "responderRelease", at(110));
  expect(onChange).toHaveBeenLastCalledWith(50);

  await fireEvent(control, "responderGrant", at(110));
  await fireEvent(control, "responderMove", at(150));
  expect(onChange).toHaveBeenLastCalledWith(70);
  await fireEvent(control, "responderRelease", at(150));
  expect(onChangeEnd).toHaveBeenCalledTimes(2);
  expect(onChangeEnd).toHaveBeenLastCalledWith(70);
});

test("kaydırmaya dönen dokunma değeri değiştirmez", async () => {
  const onChange = jest.fn();
  const { control } = await setup(<Slider onChange={onChange} />);
  await fireEvent(control, "responderGrant", at(110));
  await fireEvent(control, "responderTerminate", at(110));
  expect(onChange).not.toHaveBeenCalled();
});

test("çoklu slider'da tutamaklar adlandırılır ve adım adım ilerler", async () => {
  const onChange = jest.fn();
  await setup(<Slider multiple label="Fiyat" defaultValue={[20, 80]} onChange={onChange} config={{ step: 5 }} />);
  const max = screen.getByRole("adjustable", { name: "Fiyat, En yüksek değer" });
  expect(max).toHaveAccessibilityValue({ min: 20, max: 100, now: 80 });
  await fireEvent(max, "accessibilityAction", { nativeEvent: { actionName: "decrement" } });
  expect(onChange).toHaveBeenCalledWith([20, 75]);
});
