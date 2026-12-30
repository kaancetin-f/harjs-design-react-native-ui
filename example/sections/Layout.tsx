import { Button, Card, Divider, GridSystem, Paper, Typography } from "@harjs/react-native-ui";
import { StyleSheet, View } from "react-native";
import Section from "./Section";

const { Grid, Row, Column } = GridSystem;

export default function Layout() {
  return (
    <View style={styles.sections}>
      <Section title="Paper" column>
        <Paper title="Members" action={<Button size="sm">Invite</Button>}>
          <Typography.Paragraph>Everyone who can open this project.</Typography.Paragraph>
        </Paper>
      </Section>

      <Section title="Card" column>
        <Card title="Weekly report" status="primary" actions={<Button size="sm" variant="borderless">Open</Button>}>
          <Typography.Paragraph>Twelve new sign-ups since Monday.</Typography.Paragraph>
        </Card>
        <Card variant="filled" color="blue" title="Filled">
          Text goes straight into the card.
        </Card>
        <Card variant="surface" color="green" title="Surface">
          Text goes straight into the card.
        </Card>
      </Section>

      <Section title="Grid" column>
        <Grid columns={3} gap={12}>
          <Paper>1</Paper>
          <Paper>2</Paper>
          <Paper>3</Paper>
          <Grid.Item colSpan={2}>
            <Paper>4, two columns</Paper>
          </Grid.Item>
          <Paper>5</Paper>
        </Grid>
        <Row>
          <Column size={8}>
            <Paper>8 / 12</Paper>
          </Column>
          <Column size={4}>
            <Paper>4 / 12</Paper>
          </Column>
        </Row>
      </Section>

      <Section title="Divider" column>
        <Divider />
        <Divider variant="dashed">or</Divider>
        <Divider variant="fade" color="blue" align="start">
          Today
        </Divider>
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({ sections: { gap: 24 } });
