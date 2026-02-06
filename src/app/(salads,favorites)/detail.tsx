import * as AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import Stack from "expo-router/stack";
import { Pressable, ScrollView, Text, View } from "react-native";

import { useFavorites } from "@/components/favorites-context";
import { salads } from "@/data/salads";

export default function DetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const salad = salads.find((s) => s.id === id);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!salad) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ color: AC.secondaryLabel as any, fontSize: 17 }}>
          Salad not found
        </Text>
      </View>
    );
  }

  const favorited = isFavorite(salad.id);

  return (
    <>
      <Stack.Screen
        options={{
          title: salad.name,
          headerRight: () => (
            <Pressable onPress={() => toggleFavorite(salad.id)} hitSlop={12}>
              <Image
                source={favorited ? "sf:heart.fill" : "sf:heart"}
                style={{
                  width: 22,
                  height: 22,
                  tintColor: favorited
                    ? (AC.systemRed as any)
                    : (AC.label as any),
                }}
              />
            </Pressable>
          ),
        }}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, gap: 20 }}
      >
        {/* Hero */}
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            height: 140,
            backgroundColor: AC.secondarySystemGroupedBackground as any,
            borderRadius: 20,
            borderCurve: "continuous",
          }}
        >
          <Text style={{ fontSize: 72 }}>{salad.emoji}</Text>
        </View>

        {/* Stats Row */}
        <View
          style={{
            flexDirection: "row",
            gap: 12,
          }}
        >
          <StatBadge label="Calories" value={`${salad.calories}`} />
          <StatBadge label="Prep Time" value={salad.prepTime} />
          <StatBadge label="Dressing" value={salad.dressing} />
        </View>

        {/* Description */}
        <View style={{ gap: 6 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "700",
              color: AC.label as any,
            }}
          >
            About
          </Text>
          <Text
            selectable
            style={{
              fontSize: 16,
              lineHeight: 22,
              color: AC.secondaryLabel as any,
            }}
          >
            {salad.description}
          </Text>
        </View>

        {/* Ingredients */}
        <View style={{ gap: 10 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "700",
              color: AC.label as any,
            }}
          >
            Ingredients
          </Text>
          <View style={{ gap: 8 }}>
            {salad.ingredients.map((ingredient) => (
              <View
                key={ingredient.name}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                  padding: 12,
                  backgroundColor:
                    AC.secondarySystemGroupedBackground as any,
                  borderRadius: 12,
                  borderCurve: "continuous",
                }}
              >
                <Text style={{ fontSize: 24 }}>{ingredient.emoji}</Text>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "500",
                    color: AC.label as any,
                  }}
                >
                  {ingredient.name}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </>
  );
}

function StatBadge({ label, value }: { label: string; value: string }) {
  return (
    <View
      style={{
        flex: 1,
        padding: 12,
        backgroundColor: AC.secondarySystemGroupedBackground as any,
        borderRadius: 12,
        borderCurve: "continuous",
        alignItems: "center",
        gap: 4,
      }}
    >
      <Text
        style={{
          fontSize: 14,
          fontWeight: "600",
          color: AC.label as any,
        }}
        numberOfLines={1}
      >
        {value}
      </Text>
      <Text
        style={{
          fontSize: 11,
          color: AC.secondaryLabel as any,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
