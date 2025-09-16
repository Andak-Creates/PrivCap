import { FontAwesome6 } from "@expo/vector-icons";
import clsx from "clsx";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type CardProps = {
  title: string;
  icon?: string;
  value: string | number;
  trend?: string;
  trendValue?: string | number;
  platform?: string;
};

const OverviewCard = ({
  title,
  icon,
  value,
  trend,
  trendValue,
  platform,
}: CardProps) => {
  return (
    <TouchableOpacity
      className="border-[1px] w-[280px] rounded-lg
    px-[20px] py-[20px] flex flex-col gap-4 bg-[#0D0D0D]"
    >
      <Text className="defaultText">{title}</Text>

      <View className="flex flex-row items-center gap-1 ">
        <FontAwesome6 name={icon} size={20} color="#FDFDFD" />

        {/* Amount/Period */}
        <Text className="defaultText text-[30px] font-semibold">{value}</Text>

        {/* Trend Tracker */}
        <Text
          className={clsx(
            trend === "arrow-trend-up" ? "text-green-500" : "text-red-500"
          )}
        >
          {" "}
          <FontAwesome6
            name={trend}
            color={trend === "arrow-trend-up" ? "green" : "red"}
            size={8}
          />{" "}
          {trendValue}
        </Text>
      </View>
      <Text className="defaultText text-[13px]">{platform}</Text>
    </TouchableOpacity>
  );
};

export default OverviewCard;
