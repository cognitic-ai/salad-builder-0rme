import * as AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

import type { Salad } from "@/data/salads";
import { useFavorites } from "./favorites-context";

export default function SaladCard({ salad }: { salad: Salad }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(salad.id);

  return (
    <Link href={`/detail?id=${salad.id}`} asChild>
      <Pressable
        style={({ pressed }) => ({
          flexDirection: "row",
          alignItems: "center",
          padding: 14,
          gap: 14,
          backgroundColor: AC.secondarySystemGroupedBackground as any,
          borderRadius: 14,
          borderCurve: "continuous",
          opacity: pressed ? 0.8 : 1,
        })}
      >
        <View
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            borderCurve: "continuous",
            backgroundColor: AC.tertiarySystemGroupedBackground as any,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ fontSize: 28 }}>{salad.emoji}</Text>
        </View>

        <View style={{ flex: 1, gap: 2 }}>
          <Text
            style={{
              fontSize: 17,
              fontWeight: "600",
              color: AC.label as any,
            }}
            numberOfLines={1}
          >
            {salad.name}
          </Text>
          <Text
            style={{
              fontSize: 13,
              color: AC.secondaryLabel as any,
            }}
            numberOfLines={1}
          >
            {salad.calories} cal · {salad.prepTime}
          </Text>
        </View>

        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            toggleFavorite(salad.id);
          }}
          hitSlop={12}
          style={{ padding: 4 }}
        >
          <Image
            source={
              favorited ? "sf:heart.fill" : "sf:heart"
            }
            style={{
              width: 22,
              height: 22,
              tintColor: favorited
                ? (AC.systemRed as any)
                : (AC.tertiaryLabel as any),
            }}
          />
        </Pressable>
      </Pressable>
    </Link>
  );
}
