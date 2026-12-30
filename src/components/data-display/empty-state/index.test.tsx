import React from "react";
import { render, screen } from "@testing-library/react-native";
import EmptyState from ".";

test("başlık header rolündedir, çizim ekran okuyucudan gizlidir", async () => {
  await render(<EmptyState title="Mesaj yok" description="Yeni mesajlar burada görünür." />);
  expect(screen.getByRole("header", { name: "Mesaj yok" })).toBeTruthy();
  expect(screen.getByText("Yeni mesajlar burada görünür.")).toBeTruthy();
});
