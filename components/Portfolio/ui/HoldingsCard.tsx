import { FontAwesome6 } from "@expo/vector-icons";
import clsx from "clsx";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type HoldingsCardProps = {
  company: string;
  status: string;
  tag: string;
  currentValue: string;
  invested: string;
  performanceValue: string | number;
  trend: string;
};

const HoldingsCard = ({
  company,
  status,
  tag,
  performanceValue,
  currentValue,
  invested,
  trend,
}: HoldingsCardProps) => {
  return (
    <TouchableOpacity className="cardStyle items-center">
      {/* Company name and tag */}
      <View className="flex flex-col gap-4">
        <View className="flex flex-row gap-6 items-center">
          <Text className="defaultText text-[25px]">{company}</Text>

          <View className="w-fit flex flex-row gap-3">
            <Text
              className={clsx(
                "tagStyle defaultText text-[10px]",
                status === "Active" ? "bg-[#C4C4C452]" : "bg-red-500"
              )}
            >
              {status}
            </Text>
            <Text className="tagStyle text-[10px] border-[1px] border-[#C4C4C452] defaultText">
              {tag}
            </Text>
          </View>
        </View>

        {/* Current value */}
        <View className="flex flex-col gap-3">
          <Text className="fadedText">Current Value</Text>
          <Text className="defaultText">{currentValue}</Text>
        </View>
      </View>

      {/* Invested and value */}
      <View className="flex flex-col gap-3 self-end">
        <Text className="fadedText text-[12px]">Invested</Text>
        <Text className="defaultText">{invested}</Text>
      </View>

      {/* Performance and value */}
      <View className="flex flex-col gap-3 self-end">
        <Text className="fadedText text-[12px]">Performance</Text>
        <Text
          className={clsx(
            "text-[16px]",
            trend === "arrow-trend-up" ? "text-green-500" : "text-red-500"
          )}
        >
          <FontAwesome6
            name={trend}
            size={10}
            color={trend === "arrow-trend-up" ? "green" : "red"}
          />{" "}
          {performanceValue}
        </Text>
      </View>

      <View>
        <FontAwesome6 name="ellipsis" size={35} color="white" />
      </View>
    </TouchableOpacity>
  );
};

export default HoldingsCard;
