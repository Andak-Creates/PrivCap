import Navigate from "@/components/Navigate";
import { Stack } from "expo-router";
import { View } from "react-native";

export default function UserTabLayout() {
  return (
    <View className="flex-1 bg-black">
      <Navigate />

      {/* content */}
      <Stack screenOptions={{ headerShown: false }} />
    </View>
  );
}
