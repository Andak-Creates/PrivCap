import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const ActivityCard = () => {
  return (
    <TouchableOpacity className="cardStyle">
      <View className="flex flex-row items-center gap-6">
        <View className="p-[15px] bg-white w-fit rounded-lg">
          <FontAwesome6 name="meta" size={20} color="black" />
        </View>

        <View className="flex flex-col gap-4">
          <Text className="text-[20px] defaultText">
            CloudSecure Technologies
          </Text>

          <View className="flex flex-row gap-[10px]">
            <View className="flex justify-center items-center bg-[#C4C4C452] px-[15px] py-[5px] rounded-full">
              <Text className="defaultText text-[10px]">Primary sales</Text>
            </View>

            <View className="border-[1px] border-[#C4C4C452] px-[15px] py-[5px] rounded-2xl flex justify-center items-center">
              <Text className="defaultText text-[10px]">Cybersecurity</Text>
            </View>
          </View>
        </View>

        <Text className="defaultText">
          <FontAwesome6 name="clock" color="white" size={12} /> 2 hours ago
        </Text>
      </View>

      <View className="flex flex-col gap-2">
        <Text className="defaultText text-right">$2.8M</Text>
        <Text className="defaultText px-[10px] py-[5px] text-right bg-green-500 rounded-xl">
          Completed
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ActivityCard;
