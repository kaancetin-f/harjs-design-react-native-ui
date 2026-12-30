// Paketi npm'e gideceği haliyle (npm pack) boş projelere kurar ve iki platform için paketler.
// Çalıştırma: npm run test:compat -- expo   (ya da bare; hedef verilmezse ikisi de denenir)
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const temporaryRoot = join(repositoryRoot, ".compat-tmp");

const app = `
import { Button, HarProvider, Icon, Spinner, Typography } from "@harjs/react-native-ui";
import type { Theme } from "@harjs/react-native-ui/types";
import { useTheme } from "@harjs/react-native-ui/hooks";

function Mode() {
  const theme: Theme = useTheme();
  return <Typography.Title>{theme.mode}</Typography.Title>;
}

export default function App() {
  return (
    <HarProvider>
      <Mode />
      <Button color="blue" icon={{ element: <Icon icon="Add" /> }} onPress={() => {}}>
        Compatibility smoke test
      </Button>
      <Spinner />
    </HarProvider>
  );
}
`;

const fixtures = {
  expo: {
    package: {
      main: "index.js",
      scripts: {
        build: "tsc --noEmit && expo export --platform ios --platform android",
      },
      dependencies: {
        expo: "~58.1.5",
        react: "19.3.0",
        "react-native": "0.88.2",
        "react-native-reanimated": "4.7.1",
        "react-native-safe-area-context": "5.11.1",
        "react-native-svg": "15.16.0",
        "react-native-worklets": "0.13.3",
      },
      devDependencies: { "@types/react": "~19.3.0", typescript: "~6.0.3" },
    },
    files: {
      "index.js": `
import { registerRootComponent } from "expo";
import App from "./App";

registerRootComponent(App);
`,
      "app.json": '{ "expo": { "name": "compat", "slug": "compat" } }',
      "tsconfig.json": '{ "extends": "expo/tsconfig.base", "compilerOptions": { "strict": true } }',
      "App.tsx": app,
    },
  },
  bare: {
    package: {
      scripts: {
        build: "npm run bundle:ios && npm run bundle:android",
        "bundle:ios": "react-native bundle --platform ios --dev false --entry-file index.js --bundle-output ios.js",
        "bundle:android":
          "react-native bundle --platform android --dev false --entry-file index.js --bundle-output android.js",
      },
      dependencies: {
        react: "19.3.0",
        "react-native": "0.89.1",
        "react-native-reanimated": "4.9.0",
        "react-native-safe-area-context": "5.11.1",
        "react-native-svg": "15.16.2",
        "react-native-worklets": "0.15.0",
      },
      devDependencies: {
        "@babel/core": "^7.25.2",
        "@react-native-community/cli": "latest",
        "@react-native/babel-preset": "0.89.1",
        "@react-native/community-cli-plugin": "0.89.1",
        "@react-native/metro-config": "0.89.1",
      },
    },
    files: {
      "index.js": `
import { AppRegistry } from "react-native";
import App from "./App";

AppRegistry.registerComponent("compat", () => App);
`,
      "babel.config.js": `
module.exports = { presets: ["module:@react-native/babel-preset"], plugins: ["react-native-worklets/plugin"] };
`,
      "metro.config.js": `
const { getDefaultConfig } = require("@react-native/metro-config");

module.exports = getDefaultConfig(__dirname);
`,
      "App.tsx": app,
    },
  },
};

function run(command, args, cwd = repositoryRoot, capture = false) {
  return execFileSync(command, args, {
    cwd,
    encoding: "utf8",
    env: { ...process.env, CI: "1", EXPO_NO_TELEMETRY: "1" },
    stdio: capture ? ["ignore", "pipe", "inherit"] : "inherit",
  });
}

function writeFixture(name, fixture, packageTarball) {
  const fixtureRoot = join(temporaryRoot, name);
  const packageJson = {
    name: `compat-${name}`,
    version: "0.0.0",
    private: true,
    ...fixture.package,
    dependencies: { ...fixture.package.dependencies, "@harjs/react-native-ui": `file:${packageTarball}` },
  };

  mkdirSync(fixtureRoot, { recursive: true });
  writeFileSync(join(fixtureRoot, "package.json"), `${JSON.stringify(packageJson, null, 2)}\n`);
  for (const [path, content] of Object.entries(fixture.files)) {
    writeFileSync(join(fixtureRoot, path), content.trimStart());
  }
  return fixtureRoot;
}

const requested = process.argv.slice(2);
const targets = requested.length > 0 ? requested : Object.keys(fixtures);
const unknown = targets.filter((target) => !fixtures[target]);
if (unknown.length > 0) throw new Error(`Bilinmeyen hedef: ${unknown.join(", ")}`);

rmSync(temporaryRoot, { recursive: true, force: true });
mkdirSync(temporaryRoot, { recursive: true });

try {
  run("npm", ["run", "build"]);
  const packResult = JSON.parse(
    run("npm", ["pack", "--json", "--ignore-scripts", "--pack-destination", temporaryRoot], repositoryRoot, true),
  );
  const packageTarball = join(temporaryRoot, packResult[0].filename);

  for (const target of targets) {
    const fixtureRoot = writeFixture(target, fixtures[target], packageTarball);
    console.log(`\n${target} deneniyor...`);
    run("npm", ["install", "--no-package-lock", "--no-audit", "--no-fund"], fixtureRoot);
    run("npm", ["run", "build"], fixtureRoot);
  }
  console.log(`\nGeçti: ${targets.join(", ")}`);
} finally {
  rmSync(temporaryRoot, { recursive: true, force: true });
}
