import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import "../global.css";

export default function Index() {
  const router = useRouter();

  return (
    <View>
      <TouchableOpacity onPress={() => router.push("/(user-tab)/Home")}>
        <Text>Go to Home</Text>
      </TouchableOpacity>
    </View>
  );
}
