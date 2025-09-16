import React from "react";
import { Text, View } from "react-native";

const Distributions = () => {
  return (
    <View>
      <Text className="defaultText text-[25px]">Distributions History</Text>
      <Text className="defaultText">
        Cash distributions and dividend payments recieved
      </Text>

      <View className="mt-[20px] flex flex-col gap-4"></View>
    </View>
  );
};

export default Distributions;
