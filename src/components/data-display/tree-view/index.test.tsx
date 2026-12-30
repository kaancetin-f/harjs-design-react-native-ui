import { act, fireEvent, render, screen } from "@testing-library/react-native";
import React from "react";
import TreeView from ".";

type File = { id: string; name: string; remote?: boolean; locked?: boolean; subitems?: File[] };

const data: File[] = [
  {
    id: "src",
    name: "src",
    subitems: [
      { id: "app", name: "app.tsx" },
      { id: "date", name: "date.ts" },
      { id: "key", name: "key.ts", locked: true },
    ],
  },
  { id: "remote", name: "remote", remote: true },
];
const props = {
  data,
  itemKey: (file: File) => file.id,
  renderItem: (file: File) => file.name,
  itemDisabled: (file: File) => Boolean(file.locked),
};

test("single: a group opens and gets selected, a disabled item does not", async () => {
  const onChange = jest.fn();
  await render(<TreeView {...props} onChange={onChange} />);
  expect(screen.queryByText("app.tsx")).toBeNull();

  await fireEvent.press(screen.getByText("src"));
  await fireEvent.press(screen.getByText("app.tsx"));
  await fireEvent.press(screen.getByText("key.ts"));
  expect(onChange.mock.calls.map(([key]) => key)).toEqual(["src", "app"]);
});

test("checkbox: checking a group checks its enabled leaves", async () => {
  const onChange = jest.fn();
  await render(
    <TreeView {...props} multiple onChange={onChange} defaultExpanded config={{ locale: "en", checkbox: true }} />,
  );

  await fireEvent.press(screen.getByRole("checkbox", { name: "src" }));
  expect(onChange.mock.calls[0][0]).toEqual(["app", "date"]);
  expect(screen.getByRole("checkbox", { name: "src" })).toBeChecked();

  await fireEvent.press(screen.getByText("app.tsx"));
  expect(onChange.mock.calls[1][0]).toEqual(["date"]);
  expect(screen.getByRole("checkbox", { name: "src" })).toBePartiallyChecked();
});

test("search opens the groups of the matches", async () => {
  await render(<TreeView {...props} config={{ locale: "en", search: true }} />);
  await fireEvent.changeText(screen.getByPlaceholderText("Search…"), "DATE");

  expect(screen.getByText("date.ts")).toBeTruthy();
  expect(screen.queryByText("app.tsx")).toBeNull();
  await fireEvent.changeText(screen.getByPlaceholderText("Search…"), "nothing");
  expect(screen.getByText("No items match your search.")).toBeTruthy();
});

test("lazy group: a failed load can be retried", async () => {
  const loadItems = jest
    .fn<Promise<File[]>, [File]>()
    .mockRejectedValueOnce(new Error("offline"))
    .mockResolvedValueOnce([{ id: "r1", name: "loaded.ts" }]);
  const itemLazy = (file: File) => Boolean(file.remote);
  await render(<TreeView {...props} itemLazy={itemLazy} loadItems={loadItems} config={{ locale: "en" }} />);

  await fireEvent.press(screen.getByText("remote"));
  await act(async () => undefined);
  await fireEvent.press(screen.getByText("Try again"));
  await act(async () => undefined);
  expect(screen.getByText("loaded.ts")).toBeTruthy();
  expect(loadItems).toHaveBeenCalledTimes(2);
});

test("wraps a text given inside a fragment", async () => {
  await render(<TreeView {...props} renderItem={(file) => <>{file.name}</>} />);
  expect(screen.getByText("src")).toBeTruthy();
});
