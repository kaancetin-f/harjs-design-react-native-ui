import React, { useState } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import Upload from ".";
import type { UploadFile, UploadRequestOption } from "../../../libs/infrastructure/types";

const photo = { uri: "file:///a.png", name: "a.png", size: 2048 };
const report = { uri: "file:///b.pdf", name: "b.pdf", size: 9 * 1024 * 1024 };

const Example = ({ onChange, ...props }: Partial<React.ComponentProps<typeof Upload>>) => {
  const [files, setFiles] = useState<UploadFile[]>([]);
  return (
    <Upload
      text="Dosya ekle"
      multiple
      onPick={async () => [photo, report]}
      {...props}
      files={files}
      onChange={(formData, next, invalid) => {
        setFiles(next);
        onChange?.(formData, next, invalid);
      }}
    />
  );
};

test("seçilen dosyalar eklenir, geçersiz olan işaretlenir, silinir", async () => {
  const onChange = jest.fn();
  await render(<Example onChange={onChange} maxSize={5} />);
  await fireEvent.press(screen.getByRole("button", { name: "Dosya ekle" }));
  expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [photo, report], true);
  expect(screen.getByText("Dosya boyutu sınırı aşıyor.")).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: "b.pdf dosyasını sil" }));
  expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [photo], false);
});

test("vazgeçilen seçim değeri değiştirmez", async () => {
  const onChange = jest.fn();
  await render(<Example onChange={onChange} onPick={async () => null} />);
  await fireEvent.press(screen.getByRole("button", { name: "Dosya ekle" }));
  expect(onChange).not.toHaveBeenCalled();
});

test("onRequest yalnız geçerli dosyalarda çalışır ve ilerlemeyi gösterir", async () => {
  const requests: UploadRequestOption[] = [];
  await render(<Example type="dropzone" maxSize={5} onRequest={(options) => void requests.push(options)} />);
  await fireEvent.press(screen.getByRole("button", { name: "Dosya ekle" }));
  expect(requests.map(({ file }) => file.name)).toEqual(["a.png"]);
  await act(async () => requests[0].onProgress(40));
  expect(screen.getByText("Yükleniyor · %40")).toBeTruthy();
  await act(async () => requests[0].onError());
  expect(screen.getByText("Yüklenemedi · %40")).toBeTruthy();
});

test("seçici hata verirse mesaj görünür, yeniden denenebilir", async () => {
  const onPick = jest.fn().mockRejectedValueOnce(new Error("izin yok")).mockResolvedValueOnce(photo);
  await render(<Example onPick={onPick} />);
  await fireEvent.press(screen.getByRole("button", { name: "Dosya ekle" }));
  expect(screen.getByText("Dosya seçilemedi. Lütfen tekrar deneyin.")).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: "Dosya ekle" }));
  expect(screen.queryByText("Dosya seçilemedi. Lütfen tekrar deneyin.")).toBeNull();
  expect(screen.getByText("a.png")).toBeTruthy();
});
