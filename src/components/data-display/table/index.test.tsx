import { fireEvent, render, screen } from "@testing-library/react-native";
import React from "react";
import Table from ".";

type User = { id: string; name: string; age: number };

const data: User[] = [
  { id: "1", name: "Cem", age: 30 },
  { id: "2", name: "Ada", age: 41 },
  { id: "3", name: "Efe", age: 25 },
];
const props = {
  data,
  trackBy: (user: User) => user.id,
  columns: [
    { title: "Name", key: "name" as const },
    { title: "Age", key: "age" as const },
  ],
};
const names = () => screen.getAllByText(/^(Cem|Ada|Efe)$/).map((node) => node.props.children);

test("sorts by the pressed title: ascending, descending, off", async () => {
  await render(<Table {...props} config={{ locale: "en", isProperties: true }} />);
  const title = () => screen.getByRole("button", { name: "Sort by Name" });

  await fireEvent.press(title());
  expect(names()).toEqual(["Ada", "Cem", "Efe"]);
  expect(title()).toHaveAccessibilityValue({ text: "Ascending" });
  await fireEvent.press(title());
  expect(names()).toEqual(["Efe", "Cem", "Ada"]);
  await fireEvent.press(title());
  expect(names()).toEqual(["Cem", "Ada", "Efe"]);
});

test("keeps the selection of other pages", async () => {
  const selections = jest.fn();
  await render(
    <Table
      {...props}
      selections={selections}
      selectionDisabled={(user) => user.id === "2"}
      pagination={{ totalRecords: 3, perPage: 2 }}
      config={{ locale: "en" }}
    />,
  );

  await fireEvent.press(screen.getByRole("checkbox", { name: "Select all rows" }));
  expect(selections).toHaveBeenLastCalledWith([data[0]]);
  expect(screen.getByRole("checkbox", { name: "Select row: Ada" })).toBeDisabled();

  await fireEvent.press(screen.getByRole("button", { name: /next/i }));
  await fireEvent.press(screen.getByRole("checkbox", { name: "Select row: Efe" }));
  expect(selections).toHaveBeenLastCalledWith([data[0], data[2]]);
});

test("search filters the rows and returns to the first page", async () => {
  const onChange = jest.fn();
  await render(
    <Table
      {...props}
      pagination={{ totalRecords: 3, perPage: 1, onChange }}
      config={{ locale: "en", globalSearch: true }}
    />,
  );
  await fireEvent.press(screen.getByRole("button", { name: /next/i }));
  expect(names()).toEqual(["Ada"]);

  await fireEvent.changeText(screen.getByPlaceholderText("Search..."), "cem");
  expect(names()).toEqual(["Cem"]);
  expect(onChange).toHaveBeenLastCalledWith(1, 1);

  await fireEvent.changeText(screen.getByPlaceholderText("Search..."), "zzz");
  expect(screen.getByText("No data found")).toBeTruthy();
});

test("server side: reports the sorting and shows the rows as they are", async () => {
  const sortedParams = jest.fn();
  await render(
    <Table
      {...props}
      sortedParams={sortedParams}
      pagination={{ totalRecords: 40, perPage: 3 }}
      config={{ locale: "en", isServerSide: true, isProperties: true }}
    />,
  );
  await fireEvent.press(screen.getByRole("button", { name: "Sort by Age" }));

  expect(sortedParams).toHaveBeenCalledWith([{ key: "age", direction: "asc" }], "age=asc");
  expect(names()).toEqual(["Cem", "Ada", "Efe"]);
  expect(screen.getByText("1 / 14")).toBeTruthy();
});

test("a pressed row gives its item", async () => {
  const onRowPress = jest.fn();
  await render(<Table {...props} onRowPress={onRowPress} />);
  await fireEvent.press(screen.getByText("Ada"));
  expect(onRowPress).toHaveBeenCalledWith(data[1]);
});

test("uygulamanın değiştirdiği sayfa boyu uygulanır", async () => {
  const table = (perPage: number) => <Table {...props} pagination={{ totalRecords: 3, perPage }} />;
  const { rerender } = await render(table(1));
  expect(screen.queryByText("Ada")).toBeNull();
  await rerender(table(3));
  expect(screen.getByText("Ada")).toBeTruthy();
});
