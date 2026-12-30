module.exports = {
  preset: "@react-native/jest-preset",
  // Worklets ve Reanimated testte yerel kod yerine JS sürümünü yükler
  resolver: "react-native-reanimated/jest/resolver.js",
  testMatch: ["<rootDir>/src/**/*.test.tsx"],
  setupFiles: ["<rootDir>/jest.setup.cjs"],
  transformIgnorePatterns: ["node_modules/(?!(@react-native|react-native|react-native-.*|@harjs)/)"],
};
