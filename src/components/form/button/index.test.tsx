import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import Button from ".";
import Icon from "../../icons";
import { HarProvider } from "../../../libs/core/application/contexts";

const styleOf = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as any;

test("basınca onPress çalışır, adı metinden gelir", async () => {
  const onPress = jest.fn();
  await render(<Button onPress={onPress}>Kaydet</Button>);
  await fireEvent.press(screen.getByRole("button", { name: "Kaydet" }));
  expect(onPress).toHaveBeenCalledTimes(1);
});

test.each([{ disabled: true }, { loading: true }])("%o iken basılamaz", async (props) => {
  const onPress = jest.fn();
  await render(
    <Button {...props} onPress={onPress}>
      Kaydet
    </Button>,
  );
  const button = screen.getByRole("button");
  await fireEvent.press(button);
  expect(onPress).not.toHaveBeenCalled();
  expect(button.props.accessibilityState).toMatchObject({ disabled: true, busy: Boolean(props.loading) });
});

test("Figma md ölçüsünü ve marka rengini kullanır, dokunma alanını genişletir", async () => {
  await render(<Button testID="button">Kaydet</Button>);
  const button = screen.getByTestId("button");
  expect(styleOf(button)).toMatchObject({
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 4,
    backgroundColor: "#4f46e5",
  });
});

test("koyu temada metin tonu değişir", async () => {
  await render(
    <HarProvider theme="dark">
      <Button variant="outlined">Kaydet</Button>
    </HarProvider>,
  );
  expect(styleOf(screen.getByText("Kaydet")).color).toBe("#818cf8");
});

test("ikon rengi ve boyutu butondan gelir", async () => {
  await render(
    <Button testID="button" icon={{ element: <Icon icon="Add" testID="icon" /> }}>
      Ekle
    </Button>,
  );
  const icon = screen.getByTestId("icon", { includeHiddenElements: true });
  expect(StyleSheet.flatten(icon.props.style)).toMatchObject({ width: 20, height: 20 });
  expect(icon.props.tintColor).toBe("#ffffff");
});

test("upperCase metni büyütür", async () => {
  await render(<Button upperCase>save</Button>);
  expect(screen.getByText("SAVE")).toBeTruthy();
});

test("yalnız ikon gösteren butonun adı metninden gelir", async () => {
  await render(
    <Button shape="circle" icon={{ element: <Icon icon="Add" /> }}>
      Ekle
    </Button>,
  );
  expect(screen.getByRole("button", { name: "Ekle" })).toBeTruthy();
});

test("Button.Group köşeleri border ayarına uyar", async () => {
  await render(
    <Button.Group border={{ radius: "12" }}>
      <Button>Bir</Button>
      <Button>İki</Button>
    </Button.Group>,
  );
  const first = styleOf(screen.getByRole("button", { name: "Bir" }));
  expect([first.borderTopLeftRadius, first.borderRadius]).toEqual([12, 0]);
});
