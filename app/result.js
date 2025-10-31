import { View, Text, Button } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ResultScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 20, textAlign: "center", marginBottom: 20 }}>
        Nilai Terkecil adalah:
      </Text>

      <Text style={{ fontSize: 32, textAlign: "center", marginBottom: 30 }}>
        {params.result}
      </Text>

      <Button title="Kembali ke Input" onPress={() => router.push("/input")} />
    </View>
  );
}
