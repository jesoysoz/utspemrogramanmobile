import { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { useRouter } from "expo-router";

export default function InputScreen() {
  const router = useRouter();
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [n3, setN3] = useState("");
  const [n4, setN4] = useState("");

  const handleCari = () => {
    if (!n1 || !n2 || !n3 || !n4) {
      Alert.alert("Error", "Semua nilai harus diisi!");
      return;
    }

    const minValue = Math.min(Number(n1), Number(n2), Number(n3), Number(n4));
    router.push(`/result?result=${minValue}`);
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 18, marginBottom: 20, textAlign: "center" }}>
        Masukkan 4 nilai
      </Text>

      <TextInput placeholder="Nilai 1" value={n1} onChangeText={setN1} keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }} />
      <TextInput placeholder="Nilai 2" value={n2} onChangeText={setN2} keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }} />
      <TextInput placeholder="Nilai 3" value={n3} onChangeText={setN3} keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }} />
      <TextInput placeholder="Nilai 4" value={n4} onChangeText={setN4} keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 20, padding: 10 }} />

      <Button title="Cari Nilai Terkecil" onPress={handleCari} />
    </View>
  );
}
