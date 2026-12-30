import React from "react";
import { render, screen } from "@testing-library/react-native";
import Spinner from ".";

test("ekran okuyucuya yükleniyor bilgisini verir", async () => {
  await render(<Spinner label="Yükleniyor" />);
  expect(screen.getByRole("progressbar", { name: "Yükleniyor" })).toBeTruthy();
});

test("boş label ile süs olur", async () => {
  await render(<Spinner label="" />);
  expect(screen.queryByRole("progressbar")).toBeNull();
});
