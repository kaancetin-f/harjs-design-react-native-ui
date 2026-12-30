import React from "react";
import { render, screen } from "@testing-library/react-native";
import Pie from ".";

test("dilimler adı ve yüzdesiyle okunur", async () => {
  await render(
    <Pie
      title="Trafik"
      data={[
        { text: "Arama", value: 3 },
        { text: "Doğrudan", value: 1 },
      ]}
    />,
  );
  expect(screen.getByLabelText("Arama, 75%")).toBeTruthy();
  expect(screen.getByLabelText("Doğrudan, 25%")).toBeTruthy();
});
