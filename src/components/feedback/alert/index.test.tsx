import React from "react";
import { render, screen } from "@testing-library/react-native";
import Alert from ".";

test("hata uyarısı hemen duyurulur, iç içe mesajlar listelenir", async () => {
  await render(<Alert status="danger" heading="Hata" message={["Ad girin.", ["En az iki harf."]]} testID="alert" />);
  expect(screen.getByTestId("alert").props).toMatchObject({
    accessibilityRole: "alert",
    accessibilityLiveRegion: "assertive",
  });
  expect(screen.getByText("Ad girin.")).toBeTruthy();
  expect(screen.getByText("En az iki harf.")).toBeTruthy();
});
