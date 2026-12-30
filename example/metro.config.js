const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");

const packageRoot = path.resolve(__dirname, "..");
const config = getDefaultConfig(__dirname);

// Paket npm'den değil, bir üst klasördeki kaynaktan okunur; değişiklik uygulamada anında görünür.
config.watchFolders = [path.join(packageRoot, "src")];
// React ve yerel modüller yalnız örnek uygulamadan gelir, iki kopya yüklenmez.
config.resolver.nodeModulesPaths = [path.join(__dirname, "node_modules")];
config.resolver.resolveRequest = (context, request, platform) => {
  if (request === "@harjs/react-native-ui") {
    return { type: "sourceFile", filePath: path.join(packageRoot, "src/index.ts") };
  }
  const fromPackage = context.originModulePath.startsWith(path.join(packageRoot, "src"));
  if (fromPackage && !request.startsWith(".")) {
    return context.resolveRequest(
      { ...context, originModulePath: path.join(__dirname, "index.ts") },
      request,
      platform,
    );
  }
  return context.resolveRequest(context, request, platform);
};

module.exports = config;
