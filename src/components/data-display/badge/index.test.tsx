import React from "react";
import { render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import Badge from ".";

test("sayaç sınırı aşınca + ile gösterilir", async () => {
  await render(
    <Badge count={120}>
      <Text>Gelen</Text>
    </Badge>,
  );
  expect(screen.getByText("99+")).toBeTruthy();
});

test("sıfır yalnız showZero ile görünür", async () => {
  const { rerender } = await render(<Badge count={0} />);
  expect(screen.queryByText("0")).toBeNull();
  await rerender(<Badge count={0} config={{ showZero: true }} />);
  expect(screen.getByText("0")).toBeTruthy();
});
