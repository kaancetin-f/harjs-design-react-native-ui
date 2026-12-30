import React from "react";
import { render, screen } from "@testing-library/react-native";
import Timeline from ".";

test("öğeler başlık, açıklama, karşı içerik ve işaretiyle çizilir", async () => {
  await render(
    <Timeline>
      <Timeline.Item title="Taslak" description="Ayşe" opposite="09:00" indicator="1" />
      <Timeline.Item title="Yayın">Yayında</Timeline.Item>
    </Timeline>,
  );
  ["Taslak", "Ayşe", "09:00", "1", "Yayın", "Yayında"].forEach((text) => expect(screen.getByText(text)).toBeTruthy());
});
