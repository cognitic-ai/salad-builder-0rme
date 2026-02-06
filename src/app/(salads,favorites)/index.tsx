import * as AC from "@bacons/apple-colors";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useNavigation } from "expo-router";

import SaladCard from "@/components/salad-card";
import { salads } from "@/data/salads";

export default function SaladsRoute() {
  const [search, setSearch] = useState("");
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerSearchBarOptions: {
        placeholder: "Search salads",
        onChangeText: (e: { nativeEvent: { text: string } }) => {
          setSearch(e.nativeEvent.text);
        },
        onCancelButtonPress: () => {
          setSearch("");
        },
      },
    });
  }, [navigation]);

  const filtered = salads.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 16, gap: 10 }}
    >
      {filtered.length === 0 ? (
        <View style={{ alignItems: "center", paddingTop: 60, gap: 8 }}>
          <Text style={{ fontSize: 40 }}>{"\u{1F50D}"}</Text>
          <Text
            style={{
              fontSize: 17,
              color: AC.secondaryLabel as any,
            }}
          >
            No salads found
          </Text>
        </View>
      ) : (
        filtered.map((salad) => <SaladCard key={salad.id} salad={salad} />)
      )}
    </ScrollView>
  );
}
