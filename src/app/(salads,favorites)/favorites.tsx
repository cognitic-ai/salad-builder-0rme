import * as AC from "@bacons/apple-colors";
import { ScrollView, Text, View } from "react-native";

import { useFavorites } from "@/components/favorites-context";
import SaladCard from "@/components/salad-card";
import { salads } from "@/data/salads";

export default function FavoritesRoute() {
  const { favorites } = useFavorites();

  const favoriteSalads = salads.filter((s) => favorites.has(s.id));

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 16, gap: 10 }}
    >
      {favoriteSalads.length === 0 ? (
        <View style={{ alignItems: "center", paddingTop: 60, gap: 8 }}>
          <Text style={{ fontSize: 40 }}>{"\u2764\uFE0F"}</Text>
          <Text
            style={{
              fontSize: 17,
              fontWeight: "600",
              color: AC.label as any,
            }}
          >
            No favorites yet
          </Text>
          <Text
            style={{
              fontSize: 15,
              color: AC.secondaryLabel as any,
              textAlign: "center",
            }}
          >
            Tap the heart on a salad to save it here
          </Text>
        </View>
      ) : (
        favoriteSalads.map((salad) => (
          <SaladCard key={salad.id} salad={salad} />
        ))
      )}
    </ScrollView>
  );
}
