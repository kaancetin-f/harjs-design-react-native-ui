module.exports = {
  preset: "@react-native/jest-preset",
  testMatch: ["<rootDir>/src/**/*.test.tsx"],
  transformIgnorePatterns: ["node_modules/(?!(@react-native|react-native|react-native-.*|@harjs)/)"],
};
