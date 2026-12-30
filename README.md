# @harjs/react-native-ui

The React Native sibling of [`@harjs/react-ui`](https://github.com/kaancetin-f/harjs-design-react-ui): the same design tokens, component names and props, built for iOS and Android.

## Installation

```bash
npx expo install @harjs/react-native-ui react-native-reanimated react-native-worklets react-native-svg
```

Without Expo, install the same packages with npm, add `react-native-worklets/plugin` as the last plugin in `babel.config.js` and run `pod install`.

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

- **Form:** Button, Button.Group
- **Layout:** Box, Row, Column, Flex, Grid
- **Data display:** Accordion, Avatar, Badge, Card, Chip, Divider, Empty State, Paper, Tabs, Timeline, Typography
- **Feedback:** Alert, Progress, Skeleton, Spinner
- **Charts:** Pie
- **Icons:** Icon

The rest follow in waves.

## Example app

```bash
cd example
npm install
npm start
```
