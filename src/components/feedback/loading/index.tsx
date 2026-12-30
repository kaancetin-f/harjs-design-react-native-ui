import React, { useEffect } from "react";
import { BackHandler, StyleSheet, View } from "react-native";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import LoadingEN from "../../../libs/core/application/locales/loading/en";
import LoadingTR from "../../../libs/core/application/locales/loading/tr";
import { SPINNER_SIZE } from "../spinner/styles";
import Track from "../spinner/Track";

/** Ekranı karartıp dokunmaları engelleyen yükleniyor katmanı. */
const Loading: React.FC<{ locale?: Intl.LocalesArgument }> = ({ locale }) => {
  // hooks
  const { color } = useTheme();
  const t = useLocale(locale, LoadingTR, LoadingEN);

  // useEffects
  // İşlem bitmeden geri tuşuyla ekrandan çıkılmasın
  useEffect(() => {
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => true);
    return () => subscription.remove();
  }, []);

  return (
    <View
      accessible
      accessibilityViewIsModal
      accessibilityRole="progressbar"
      accessibilityLabel={t("Loading.Label")}
      accessibilityState={{ busy: true }}
      style={[StyleSheet.absoluteFill, { alignItems: "center", justifyContent: "center", backgroundColor: color.transparentOverlay }]}
    >
      <Track {...SPINNER_SIZE.lg} color={color.iconOnDark} />
    </View>
  );
};

Loading.displayName = "Loading";
export default Loading;
