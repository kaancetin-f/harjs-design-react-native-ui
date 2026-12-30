import { DatePicker, Upload } from "@harjs/react-native-ui";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Section from "./Section";

type Files = Parameters<typeof Upload>[0]["files"];
type Request = NonNullable<Parameters<typeof Upload>[0]["onRequest"]>;

const SAMPLES: Files = [
  { uri: "https://picsum.photos/seed/har/600/400", name: "photo.jpg", type: "image/jpeg", size: 482_000 },
  { uri: "file:///report.pdf", name: "report.pdf", size: 1_240_000 },
  { uri: "file:///archive.zip", name: "archive.zip", size: 9_000_000 },
];

// Stands in for expo-document-picker so the example needs no native module.
const picker = () => {
  let next = 0;
  return async () => SAMPLES[next++ % SAMPLES.length];
};

const upload: Request = ({ onProgress, onSuccess }) => {
  let percent = 0;
  const timer = setInterval(() => {
    percent += 20;
    if (percent < 100) onProgress(percent);
    else {
      clearInterval(timer);
      onSuccess();
    }
  }, 200);
};

export default function Pickers() {
  const [list, setList] = useState<Files>(SAMPLES);
  const [grid, setGrid] = useState<Files>(SAMPLES.slice(0, 2));
  const [drop, setDrop] = useState<Files>([]);
  const [pickList] = useState(picker);
  const [pickGrid] = useState(picker);
  const [pickDrop] = useState(picker);

  return (
    <View style={styles.page}>
      <Section title="Date Picker" column>
        <DatePicker label="Date" defaultValue="2026-03-05" config={{ locale: "en" }} />
        <DatePicker
          label="Range"
          multiple
          defaultValue={{ start: "2026-03-05", end: "2026-03-18" }}
          config={{ locale: "en" }}
        />
        <DatePicker
          label="Date and time"
          defaultValue="2026-03-05T14:30"
          min="2026-03-03T10:00"
          config={{ locale: "en", isClock: true, step: { minutes: 5 } }}
        />
        <DatePicker label="Time" config={{ locale: "en", isOnlyClock: true }} />
        <DatePicker placeholder="Placeholder" validation={{ text: "Choose a date." }} config={{ locale: "en" }} />
        <DatePicker placeholder="Disabled" disabled />
      </Section>

      <Section title="Upload" column>
        <Upload
          text="Add file"
          multiple
          files={list}
          maxSize={5}
          onChange={(_, files) => setList(files)}
          onPick={pickList}
          onRequest={upload}
          onPreview={() => undefined}
          config={{ locale: "en" }}
        />
      </Section>

      <Section title="Upload, grid" column>
        <Upload
          text="Add file"
          type="grid"
          multiple
          files={grid}
          progress={{ "photo.jpg": { percent: 60 }, "report.pdf": { percent: 100, status: "success" } }}
          onChange={(_, files) => setGrid(files)}
          onPick={pickGrid}
          config={{ locale: "en" }}
        />
      </Section>

      <Section title="Upload, dropzone" column>
        <Upload
          text="Upload your documents"
          type="dropzone"
          multiple
          files={drop}
          allowedTypes={["image/jpeg", "application/pdf"]}
          maxSize={5}
          onChange={(_, files) => setDrop(files)}
          onPick={pickDrop}
          onRequest={upload}
          config={{ locale: "en" }}
        />
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({ page: { gap: 24 } });
