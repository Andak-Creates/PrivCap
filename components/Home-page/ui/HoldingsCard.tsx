import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import * as Progress from "react-native-progress";

const HoldingsCard = () => {
  const [value, setValue] = React.useState("75");
  const percentage = parseFloat(value) / 100;
  return (
    <View className="cardStyle">
      {/* Company */}
      <View className="flex flex-col items-center justify-center gap-[20px]">
        <Text className="text-[20px] defaultText">TechGrowth Venture</Text>

        <View className="flex flex-row gap-[10px]">
          <TouchableOpacity className="flex justify-center items-center bg-[#C4C4C452] px-[15px] py-[5px] rounded-full">
            <Text className="defaultText text-[10px]">Technology</Text>
          </TouchableOpacity>

          <TouchableOpacity className="border-[1px] border-[#C4C4C452] px-[15px] py-[5px] rounded-2xl flex justify-center items-center">
            <Text className="defaultText text-[10px]">Series B</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Investment */}
      <View className="flex flex-col gap-[20px] items-center">
        <Text className="defaultText">Investments</Text>
        <Text className="defaultText">$2.8M</Text>
      </View>

      {/* Current Value */}
      <View className="flex flex-col gap-[20px] items-center">
        <Text className="defaultText">Current Value</Text>
        <Text className="defaultText">$4.2M</Text>
      </View>

      {/* Trend and amount */}
      <View className="flex flex-col gap-[20px] items-center">
        <Text className="text-green-500">
          {" "}
          <FontAwesome6 name={"arrow-trend-up"} color="green" size={8} /> +50.0%
        </Text>
        <Text className=" text-[#FDFDFDBF]">+$2.8M</Text>
      </View>

      {/* Progress */}
      <View className="flex flex-col gap-[20px] items-center">
        <View className="flex flex-row gap-[120px]">
          <Text className="defaultText">Progress</Text>
          <Text className="defaultText">75%</Text>
        </View>

        <Progress.Bar
          progress={percentage}
          width={200}
          color="green"
          height={8}
          borderRadius={5}
        />
      </View>

      {/* Filter and Eyeball */}
      <View className="flex flex-row gap-[20px] items-center">
        <TouchableOpacity className="p-[10px] bg-white rounded-lg w-fit">
          <FontAwesome6 name={"eye"} size={15} color="black" />
        </TouchableOpacity>

        <TouchableOpacity className="p-[10px] bg-white rounded-lg w-fit">
          <FontAwesome6 name={"sliders"} size={15} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HoldingsCard;
