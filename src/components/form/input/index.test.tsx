import React, { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Input from ".";
import Icon from "../../icons";

test("Input değeri bildirir ve büyük harfe çevirir", async () => {
  const onChangeText = jest.fn();
  await render(<Input label="Ad" upperCase onChangeText={onChangeText} />);
  await fireEvent.changeText(screen.getByLabelText("Ad"), "ışık");
  expect(onChangeText).toHaveBeenCalledWith("ISIK");
  expect(screen.getByDisplayValue("ISIK")).toBeTruthy();
});

test("etiket yoksa placeholder değer girilince yüzen etiket olur", async () => {
  await render(<Input placeholder="Şehir" required />);
  expect(screen.queryByText(/Şehir/)).toBeNull();
  await fireEvent.changeText(screen.getByPlaceholderText("Şehir *"), "Ankara");
  expect(screen.getByText(/Şehir/)).toBeTruthy();
});

test("parola düğmesi metni gösterir ve gizler", async () => {
  await render(<Input label="Parola" type="password" defaultValue="gizli" />);
  expect(screen.getByLabelText("Parola").props.secureTextEntry).toBe(true);
  await fireEvent.press(screen.getByRole("button", { name: "Parolayı göster" }));
  expect(screen.getByLabelText("Parola").props.secureTextEntry).toBe(false);
  expect(screen.getByRole("button", { name: "Parolayı gizle" })).toBeTruthy();
});

test("ekler ve basılabilen ikon", async () => {
  const onPress = jest.fn();
  await render(
    <Input label="Adres" validation={{ text: "Hatalı" }}>
      <Input.AddonBefore>https://</Input.AddonBefore>
      <Input.Icon position="end" onPress={onPress} accessibilityLabel="Kopyala">
        <Icon icon="Copy" />
      </Input.Icon>
    </Input>,
  );
  expect(screen.getByText("https://")).toBeTruthy();
  expect(screen.getByText("Hatalı")).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: "Kopyala" }));
  expect(onPress).toHaveBeenCalledTimes(1);
});

test("Decimal noktalı değer verir, yazılan ayırıcıyı korur", async () => {
  const onChangeText = jest.fn();
  const Example = () => {
    const [value, setValue] = useState("");
    return (
      <Input.Decimal
        label="Oran"
        value={value}
        onChangeText={(next) => {
          onChangeText(next);
          setValue(next);
        }}
      />
    );
  };
  await render(<Example />);
  await fireEvent.changeText(screen.getByLabelText("Oran"), "12,");
  expect(onChangeText).toHaveBeenLastCalledWith("12.");
  await fireEvent.changeText(screen.getByLabelText("Oran"), "12,5x");
  expect(onChangeText).toHaveBeenLastCalledWith("12.5");
  expect(screen.getByDisplayValue("12,5")).toBeTruthy();
});

test("FormattedDecimal yazarken gruplar, çıkınca basamakları tamamlar", async () => {
  const onChangeText = jest.fn();
  await render(<Input.FormattedDecimal label="Tutar" digits={{ minimum: 2 }} onChangeText={onChangeText} />);
  await fireEvent.changeText(screen.getByLabelText("Tutar"), "1234567,5");
  expect(onChangeText).toHaveBeenLastCalledWith("1234567.5");
  expect(screen.getByDisplayValue("1.234.567,5")).toBeTruthy();
  await fireEvent(screen.getByLabelText("Tutar"), "blur");
  expect(screen.getByDisplayValue("1.234.567,50")).toBeTruthy();
});

test("dışarıdan sıfırlanan sayı alanı boşalır", async () => {
  const { rerender } = await render(<Input.FormattedDecimal label="Tutar" value={1500} />);
  expect(screen.getByDisplayValue("1.500")).toBeTruthy();
  await rerender(<Input.FormattedDecimal label="Tutar" value="" />);
  expect(screen.queryByDisplayValue("1.500")).toBeNull();
});

test("Phone maskeler ve yalnız rakam verir", async () => {
  const onChangeText = jest.fn();
  await render(<Input.Phone label="Telefon" values={{ option: "+90", value: "5320000000" }} onChangeText={onChangeText} />);
  const input = screen.getByLabelText("Telefon");
  expect(input.props.value).not.toBe("5320000000");
  await fireEvent.changeText(input, "532 111 22 33");
  expect(onChangeText).toHaveBeenCalledWith("5321112233");
});

test("Pin rakam dışını atar ve uzunluğu aşmaz", async () => {
  const onChangeText = jest.fn();
  await render(<Input.Pin label="Kod" character={4} onChangeText={onChangeText} />);
  await fireEvent.changeText(screen.getByLabelText("Kod"), "1a2 345");
  expect(onChangeText).toHaveBeenCalledWith("1234");
});

test("Tags ayırıcı, gönder ve Backspace ile çalışır", async () => {
  const onChange = jest.fn();
  await render(<Input.Tags label="Etiketler" onChange={onChange} />);
  const input = screen.getByLabelText("Etiketler");
  await fireEvent.changeText(input, "bir,");
  expect(onChange).toHaveBeenLastCalledWith(["bir"]);
  await fireEvent.changeText(input, "iki");
  await fireEvent(input, "submitEditing", {});
  expect(onChange).toHaveBeenLastCalledWith(["bir", "iki"]);
  await fireEvent.changeText(input, "üç, dört, bir");
  expect(onChange).toHaveBeenLastCalledWith(["bir", "iki", "üç", "dört"]);
  await fireEvent(input, "keyPress", { nativeEvent: { key: "Backspace" } });
  expect(onChange).toHaveBeenLastCalledWith(["bir", "iki", "üç"]);
  await fireEvent.press(screen.getByRole("button", { name: "iki etiketini sil" }));
  expect(onChange).toHaveBeenLastCalledWith(["bir", "üç"]);
});

test("reddedilen etiket metinde kalır", async () => {
  const onReject = jest.fn();
  await render(<Input.Tags label="Etiketler" defaultValue={["a"]} onReject={onReject} />);
  await fireEvent.changeText(screen.getByLabelText("Etiketler"), "a,");
  expect(onReject).toHaveBeenCalledWith({ value: "a", reason: "duplicate" });
  expect(screen.getByDisplayValue("a")).toBeTruthy();
});

test("etiket dokununca yerinde düzenlenir", async () => {
  const onChange = jest.fn();
  await render(<Input.Tags label="Etiketler" defaultValue={["eski"]} onChange={onChange} config={{ editable: true }} />);
  await fireEvent.press(screen.getByText("eski"));
  const edit = screen.getByLabelText("eski etiketini düzenle");
  await fireEvent.changeText(edit, "yeni");
  await fireEvent(edit, "blur");
  expect(onChange).toHaveBeenCalledWith(["yeni"]);
});

test("Textarea çok satırlıdır", async () => {
  await render(<Input.Textarea label="Not" rows={3} />);
  expect(screen.getByLabelText("Not").props.multiline).toBe(true);
});

test("Input ve Input.Decimal değer undefined olunca boşalır", async () => {
  const fields = (value?: string) => (
    <>
      <Input label="Ad" value={value} onChangeText={() => {}} />
      <Input.Decimal label="Tutar" value={value} onChangeText={() => {}} />
    </>
  );
  const { rerender } = await render(fields());
  await fireEvent.changeText(screen.getByLabelText("Ad"), "12");
  await fireEvent.changeText(screen.getByLabelText("Tutar"), "12");
  await rerender(fields("12"));
  await rerender(fields());
  expect(screen.getByLabelText("Ad").props.value).toBe("");
  expect(screen.getByLabelText("Tutar").props.value).toBe("");
});

test("Input.Phone sondan sonuna kadar silinir, ülke seçicisinin adı vardır", async () => {
  const Example = () => {
    const [value, setValue] = useState("555123");
    return (
      <Input.Phone
        label="Tel"
        options={[{ value: "+90", text: "+90" }]}
        values={{ option: "+90", value }}
        onChangeText={setValue}
      />
    );
  };
  await render(<Example />);
  expect(screen.getByRole("combobox", { name: "Ülke kodu" })).toBeTruthy();
  for (let left = 5; left >= 0; left -= 1) {
    const { value } = screen.getByLabelText("Tel").props;
    await fireEvent.changeText(screen.getByLabelText("Tel"), value.slice(0, -1));
    expect(screen.getByLabelText("Tel").props.value.replace(/\D/g, "")).toHaveLength(left);
  }
});
