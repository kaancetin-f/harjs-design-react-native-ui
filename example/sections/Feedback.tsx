import { Alert, Button, Progress, Skeleton } from "@harjs/react-native-ui";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Section from "./Section";

const STATUSES = ["information", "success", "warning", "danger"] as const;
const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

export default function Feedback() {
  const [value, setValue] = useState(40);

  return (
    <View style={styles.sections}>
      <Section title="Alert" column>
        {STATUSES.map((status) => (
          <Alert key={status} status={status} heading={`Heading ${status}`} message="The message of the alert." />
        ))}
        <Alert variant="filled" status="success" message="The record is saved." emphasize={["saved"]} />
        <Alert variant="outlined" status="warning" config={{ bar: true }} message="Your trial ends in three days." />
        <Alert
          status="danger"
          heading="The form has errors"
          message={["Enter your name.", ["At least two letters."], "Choose a date."]}
        />
      </Section>

      <Section title="Progress" column>
        {SIZES.map((size) => (
          <Progress key={size} size={size} value={value} />
        ))}
        <Progress value={value} isVisibleValue config={{ autoColor: true }} />
        <Button size="sm" variant="outlined" color="gray" onPress={() => setValue((current) => (current + 20) % 120)}>
          Change value
        </Button>
      </Section>
      <Section title="Circle">
        {SIZES.map((size) => (
          <Progress key={size} type="circle" size={size} value={value} isVisibleValue color="green" />
        ))}
      </Section>

      <Section title="Skeleton">
        <Skeleton shape="circle" width={48} />
        <View style={styles.lines}>
          <Skeleton width="60%" />
          <Skeleton width="100%" />
        </View>
      </Section>
      <Skeleton shape="block" width="100%" height={120} />
    </View>
  );
}

const styles = StyleSheet.create({ sections: { gap: 24 }, lines: { flex: 1, gap: 8 } });
