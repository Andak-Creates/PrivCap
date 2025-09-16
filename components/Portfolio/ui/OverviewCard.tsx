import { FontAwesome6 } from "@expo/vector-icons";
import clsx from "clsx";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type OverviewCardProps = {
  title: string;
  icon: string;
  value: string;
  valueColor?: string | null;
  trend?: string;
  bottomText: string;
};

const OverviewCard = ({
  title,
  icon,
  value,
  trend,
  valueColor,
  bottomText,
}: OverviewCardProps) => {
  return (
    <TouchableOpacity
      className="
    flex flex-col justify-center gap-[10px]
      w-[280px]
     py-[20px] px-[20px] cardBackground rounded-lg"
    >
      {/* Topic and icon */}
      <View className="flex flex-row justify-between items-center">
        <Text className="semiFadedText">{title}</Text>
        <FontAwesome6
          name={icon}
          color={valueColor === "green" || valueColor ? valueColor : "white"}
          size={20}
        />
      </View>

      <View>
        <Text
          className={clsx(
            `text-[30px] font-semibold`,
            valueColor ? `text-${valueColor}-500` : "text-white"
          )}
        >
          {value}
        </Text>
      </View>

      <View>
        <Text className="fadedText">
          <FontAwesome6 name={trend} color="green" size={10} /> {bottomText}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default OverviewCard;
