import React, { useEffect } from "react";
import { BackHandler, StyleSheet, View } from "react-native";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import { SPINNER_SIZE } from "../spinner/styles";
import Track from "../spinner/Track";

/** Ekranı karartıp dokunmaları engelleyen yükleniyor katmanı. */
const Loading: React.FC = () => {
  // hooks
  const { color } = useTheme();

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
      accessibilityLabel="Loading"
      accessibilityState={{ busy: true }}
      style={[StyleSheet.absoluteFill, { alignItems: "center", justifyContent: "center", backgroundColor: color.transparentOverlay }]}
    >
      <Track {...SPINNER_SIZE.lg} color={color.iconOnDark} />
    </View>
  );
};

Loading.displayName = "Loading";
export default Loading;
