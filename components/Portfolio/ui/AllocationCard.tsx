import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

type CardProps = {
  tag: string;
  amount: number | string;
  rate: number | string;
};

const AllocationCard = ({ tag, amount, rate }: CardProps) => {
  return (
    <View
      className="cardBackground py-[5px] px-[15px] w-[100%]
          flex flex-row justify-between items-center rounded-lg"
    >
      <View className="flex flex-row gap-4 justify-center items-center">
        <FontAwesome6 name="circle" size={10} color="white" />
        <Text className="defaultText">{tag}</Text>
      </View>

      <View className="flex flex-col gap-2">
        {/* Amount */}
        <Text className="defaultText">{amount}</Text>

        {/* Percentage */}
        <Text className="fadedText text-[10px] text-right">{rate}</Text>
      </View>
    </View>
  );
};

export default AllocationCard;
