import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import Avatar from ".";

test("ad ve durum ekran okuyucuya tek ad olarak verilir, baş harfler görünür", async () => {
  await render(<Avatar name="Ayşe Yılmaz" status="online" config={{ locale: "en" }} />);
  expect(screen.getByLabelText(/^Ayşe Yılmaz, /)).toBeTruthy();
  expect(screen.getByText("AY")).toBeTruthy();
});

test("görsel yüklenemezse baş harflere döner", async () => {
  await render(<Avatar name="Can Demir" src="https://example.com/a.png" testID="avatar" />);
  expect(screen.queryByText("CD")).toBeNull();
  const image = screen.getByTestId("avatar").children[0] as never;
  await fireEvent(image, "error");
  expect(screen.getByText("CD")).toBeTruthy();
});

test("grup sığmayanları +N olarak sayar", async () => {
  await render(
    <Avatar.Group max={2}>
      <Avatar name="Ali Ak" />
      <Avatar name="Bora Boz" />
      <Avatar name="Cem Can" />
      <Avatar name="Deniz Dal" />
    </Avatar.Group>,
  );
  expect(screen.getByText("+2")).toBeTruthy();
  expect(screen.queryByText("CC")).toBeNull();
});
