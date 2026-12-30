import React from "react";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import Typography from ".";
import { HarProvider } from "../../../libs/core/application/contexts";

const styleOf = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as any;

test("Title başlık olarak okunur ve ölçüsünü token'dan alır", async () => {
  await render(<Typography.Title size="2xl">Başlık</Typography.Title>);
  const title = screen.getByRole("header", { name: "Başlık" });
  expect(styleOf(title)).toMatchObject({ fontSize: 32, lineHeight: 40, fontWeight: "700", letterSpacing: -0.96 });
});

test("Paragraph token olmayan rengi olduğu gibi kullanır", async () => {
  await render(<Typography.Paragraph color="#123456">Metin</Typography.Paragraph>);
  expect(styleOf(screen.getByText("Metin")).color).toBe("#123456");
});

test("kalınlık başına font verilince fontWeight yazılmaz", async () => {
  await render(
    <HarProvider fonts={{ interface: { "400": "Inter_400Regular" } }}>
      <Typography.Paragraph>Metin</Typography.Paragraph>
    </HarProvider>,
  );
  const style = styleOf(screen.getByText("Metin"));
  expect(style.fontFamily).toBe("Inter_400Regular");
  expect(style.fontWeight).toBeUndefined();
});

test("Blockquote kaynağı, Code bütün metni gösterir", async () => {
  await render(
    <>
      <Typography.Blockquote cite="Kaan">Alıntı</Typography.Blockquote>
      <Typography.Code code={"const a = 1;"} />
      <Typography.Kbd>K</Typography.Kbd>
    </>,
  );
  expect(screen.getByText("Kaan")).toBeTruthy();
  expect(screen.getByText("const a = 1;")).toBeTruthy();
  expect(screen.getByText("K")).toBeTruthy();
});
