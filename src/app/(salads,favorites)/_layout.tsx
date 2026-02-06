import * as AC from "@bacons/apple-colors";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import Stack from "expo-router/stack";
import { useMemo } from "react";

import type { NativeStackNavigationOptions } from "@react-navigation/native-stack";

const AppleStackPreset: NativeStackNavigationOptions =
  process.env.EXPO_OS !== "ios"
    ? {}
    : isLiquidGlassAvailable()
      ? {
          headerTransparent: true,
          headerShadowVisible: false,
          headerLargeTitleShadowVisible: false,
          headerLargeStyle: { backgroundColor: "transparent" },
          headerTitleStyle: { color: AC.label as any },
          headerBlurEffect: "none",
          headerBackButtonDisplayMode: "minimal",
        }
      : {
          headerTransparent: true,
          headerShadowVisible: true,
          headerLargeTitleShadowVisible: false,
          headerLargeStyle: { backgroundColor: "transparent" },
          headerBlurEffect: "systemChromeMaterial",
          headerBackButtonDisplayMode: "default",
        };

export const unstable_settings = {
  salads: { anchor: "index" },
  favorites: { anchor: "favorites" },
};

export default function Layout({ segment }: { segment: string }) {
  const screen = segment.match(/\((.*)\)/)?.[1]!;

  const options = useMemo(() => {
    switch (screen) {
      case "salads":
        return { title: "Salads", headerLargeTitle: true };
      case "favorites":
        return { title: "Favorites", headerLargeTitle: true };
      default:
        return {};
    }
  }, [screen]);

  return (
    <Stack screenOptions={AppleStackPreset}>
      <Stack.Screen name={screen} options={options} />
      <Stack.Screen name="detail" options={{ title: "Details" }} />
    </Stack>
  );
}
