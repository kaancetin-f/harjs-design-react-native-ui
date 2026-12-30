import {
  Avatar,
  Button,
  Drawer,
  Icon,
  Modal,
  Popover,
  ToggleTip,
  Typography,
  useConfirm,
  useLoading,
  useNotification,
} from "@harjs/react-native-ui";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Section from "./Section";

const PLACEMENTS = ["bottom", "right", "left"] as const;
const STATUSES = ["success", "information", "warning", "error"] as const;
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export default function Overlays() {
  const [modal, setModal] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [placement, setPlacement] = useState<(typeof PLACEMENTS)[number]>("bottom");
  const notification = useNotification();
  const confirm = useConfirm();
  const { setIsLoading } = useLoading();

  const remove = async () => {
    const yes = await confirm.ask({
      title: "Delete the project?",
      message: "This cannot be undone.",
      status: "delete",
      confirmText: "Delete",
      cancelText: "Cancel",
    });
    if (yes) notification.success("Project deleted");
  };

  const load = async () => {
    setIsLoading(true);
    await wait(1500);
    setIsLoading(false);
  };

  return (
    <View style={styles.sections}>
      <Section title="Modal">
        <Button onPress={() => setModal(true)}>Open modal</Button>
        <Modal
          open={{ get: modal, set: setModal }}
          title="Edit profile"
          description="Changes are visible to your team."
          config={{ locale: "en" }}
          footer={
            <>
              <Button variant="outlined" color="gray" onPress={remove}>
                Delete
              </Button>
              <Button onPress={() => notification.success("Saved", { message: "The modal is still open." })}>Save</Button>
            </>
          }
        >
          <Typography.Paragraph>Notifications and questions open above this window.</Typography.Paragraph>
          <Popover title="Inside a modal" message="A popover works here too.">
            <Button variant="outlined" color="gray">
              Popover
            </Button>
          </Popover>
        </Modal>
      </Section>

      <Section title="Drawer">
        {PLACEMENTS.map((name) => (
          <Button
            key={name}
            variant="outlined"
            color="gray"
            onPress={() => {
              setPlacement(name);
              setDrawer(true);
            }}
          >
            {`From ${name}`}
          </Button>
        ))}
        <Drawer
          open={{ get: drawer, set: setDrawer }}
          placement={placement}
          size="xs"
          title="Filters"
          config={{ locale: "en" }}
        >
          Swipe toward the edge to close.
        </Drawer>
      </Section>

      <Section title="Popover and Toggle Tip">
        <Popover title="Shipping" message="Two to four working days.">
          <Button variant="outlined" color="gray">
            Details
          </Button>
        </Popover>
        <Popover
          title="Archive this item?"
          message="You can restore it later."
          onConfirm={(yes) => notification.information(yes ? "Archived" : "Kept")}
          config={{ locale: "en" }}
        >
          <Button variant="outlined" color="gray">
            Archive
          </Button>
        </Popover>
        <Popover title="Ayşe Yılmaz" message="Product designer">
          <Avatar name="Ayşe Yılmaz" />
        </Popover>
        <ToggleTip content="Opens on tap, closes on the next one." config={{ arrow: true, locale: "en" }} />
      </Section>

      <Section title="Notification">
        {STATUSES.map((status) => (
          <Button
            key={status}
            size="sm"
            variant="outlined"
            color="gray"
            onPress={() => notification[status](`Status ${status}`, { message: "Swipe sideways to dismiss." })}
          >
            {status}
          </Button>
        ))}
        <Button
          size="sm"
          onPress={() =>
            void notification.promise(() => wait(1500), { loading: "Uploading", success: "Uploaded", error: "Failed" })
          }
        >
          promise
        </Button>
      </Section>

      <Section title="Confirm and Loading">
        <Button color="red" onPress={remove}>
          Delete
        </Button>
        <Button variant="outlined" color="gray" onPress={load}>
          Load
        </Button>
      </Section>

      <Section title="Button.Action and Button.Split">
        <Button.Action accessibilityLabel="More">
          <Button icon={{ element: <Icon icon="Add" /> }} onPress={() => notification.success("Added")}>
            Add
          </Button>
          <Button icon={{ element: <Icon icon="Info" /> }}>Details</Button>
          <Button color="red" icon={{ element: <Icon icon="X" /> }}>
            Remove
          </Button>
        </Button.Action>
        <Button.Split onPress={() => notification.success("Saved")} config={{ menuLabel: "More options" }}>
          Save
          <Button>Save as draft</Button>
          <Button>Save and close</Button>
        </Button.Split>
        <Button.Split variant="filled" color="primary" config={{ menuLabel: "More options" }}>
          Publish
          <Button>Schedule</Button>
        </Button.Split>
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({ sections: { gap: 24 } });
