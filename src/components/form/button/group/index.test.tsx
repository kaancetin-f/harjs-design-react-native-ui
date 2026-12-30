import React from "react";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import Button from "..";

test("yalnız dış köşeler yuvarlaktır", async () => {
  await render(
    <Button.Group accessibilityLabel="Dönem">
      <Button testID="first">Gün</Button>
      <Button testID="last">Ay</Button>
    </Button.Group>,
  );
  const styleOf = (id: string) => StyleSheet.flatten(screen.getByTestId(id).props.style as never);
  expect(styleOf("first")).toMatchObject({ borderTopLeftRadius: 4, borderRadius: 0 });
  expect(styleOf("last")).toMatchObject({ borderTopRightRadius: 4, borderRadius: 0 });
});
