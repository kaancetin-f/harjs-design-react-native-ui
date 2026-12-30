import React from "react";
import { render, screen } from "@testing-library/react-native";
import Progress from ".";

test.each(["line", "circle"] as const)("%s değeri 0-100 arasında bildirir", async (type) => {
  await render(<Progress type={type} value={140} isVisibleValue />);
  expect(screen.getByRole("progressbar").props.accessibilityValue).toEqual({ min: 0, max: 100, now: 100 });
  expect(screen.getByText("100%")).toBeTruthy();
});
