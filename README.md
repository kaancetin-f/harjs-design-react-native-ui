# @harjs/react-native-ui

The React Native sibling of [`@harjs/react-ui`](https://github.com/kaancetin-f/harjs-design-react-ui): the same design tokens, component names and props, built for iOS and Android.

## Installation

```bash
npm install @harjs/react-native-ui
```

The package has no native code and needs no other library, Babel plugin or `pod install`.

Requires React Native 0.88 or newer.

## Usage

```tsx
import { Button, HarProvider } from "@harjs/react-native-ui";

export default function App() {
  return (
    <HarProvider>
      <Button onPress={() => {}}>Save</Button>
    </HarProvider>
  );
}
```

`HarProvider` follows the device theme. Pass `theme="light"` or `theme="dark"` to fix it.

### Safe area

React Native does not report the size of the notch and the home indicator. Pass them to `HarProvider` so that Modal, Drawer, Notification and other overlays stay clear of them, for example with `react-native-safe-area-context`:

```tsx
const insets = useSafeAreaInsets();

<HarProvider insets={insets}>
```

Without `insets`, only the height of the Android status bar is taken into account.

### Icons

`Icon` holds only the icons that the components draw themselves, as PNG files. For your own icons, pass any element:

```tsx
<Button icon={{ element: <Image source={require("./heart.png")} style={{ width: 20, height: 20 }} /> }}>Like</Button>
```

### Overlays

Notifications, confirmations and the loading screen are opened with hooks. Add their providers inside `HarProvider`:

```tsx
<HarProvider>
  <LoadingProvider>
    <NotificationProvider>
      <App />
    </NotificationProvider>
  </LoadingProvider>
</HarProvider>
```

```tsx
const notification = useNotification();
const confirm = useConfirm();

if (await confirm.ask({ title: "Delete the project?", status: "delete" })) {
  notification.success("Project deleted");
}
```

### Fonts

The design uses Inter and JetBrains Mono. Components fall back to the system font until the app loads them and passes their names:

```tsx
<HarProvider
  fonts={{
    interface: {
      "400": "Inter_400Regular",
      "500": "Inter_500Medium",
      "600": "Inter_600SemiBold",
      "700": "Inter_700Bold",
    },
  }}
>
```

## Components

- **Form:** Button, Button.Group, Button.Action, Button.Split, Checkbox, Date Picker, Input (Decimal, FormattedDecimal, Phone, Pin, Tags, Textarea), Radio, Rating, Search Field, Segmented Control, Select, Slider, Switch, Upload
- **Layout:** Box, Row, Column, Flex, Grid
- **Data display:** Accordion, Avatar, Badge, Calendar, Card, Chip, Divider, Empty State, Paper, Table, Tabs, Timeline, Tree View, Typography
- **Feedback:** Alert, Drawer, Loading, Modal, Notification, Popover, Popup Confirm, Progress, Skeleton, Spinner, Toggle Tip
- **Navigation:** Pagination, Steps, Wizard
- **Charts:** Pie
- **Icons:** Icon

Layout, Menu, Breadcrumb, Tooltip, Splitter, Transfer List, Diagram, Gantt, Text Editor, Drag & Drop, Kanban Board and Tour of `@harjs/react-ui` are made for a mouse and a wide screen, so they are not in this package. `Table` covers search, sorting, selection and pagination; column filters, inline editing, sub rows, tree view, row dragging, import/export and column management are not supported.

## Example app

```bash
cd example
npm install
npm start
```
