import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import AllocationCard from "../ui/AllocationCard";

const AllocationTab = () => {
  return (
    <View className="flex flex-row justify-between mt-[30px]">
      {/* Sector Allocation */}
      <View className="w-[48%] border-[1px] border-white py-[15px] px-[20px] rounded-lg">
        <View>
          <Text className="defaultText text-[25px]">Sector Allocation</Text>
          <Text className="defaultText ">
            Portfolio distribution by investment sector
          </Text>
        </View>

        {/* Allocation Tags */}
        <View
          className=" flex flex-col gap-4 mt-[20px]
        "
        >
          <AllocationCard tag="Technology" amount="$2,450,000" rate="47.2%" />

          <AllocationCard tag="Healthcare" amount="$2,450,000" rate="47.2%" />

          <AllocationCard tag="Real Estate" amount="$2,450,000" rate="47.2%" />

          <AllocationCard tag="Agriculture" amount="$2,450,000" rate="47.2%" />
        </View>
      </View>

      {/* Allocation Details */}
      <View className="w-[48%] border-[1px] border-white py-[15px] px-[20px] rounded-lg">
        <View className="flex flex-row justify-between items-center">
          <View>
            <Text className="defaultText text-[25px]">Allocation Details</Text>
            <Text className="defaultText mb-[20px]">
              Detailed breakdown by sector performance
            </Text>
          </View>

          <TouchableOpacity className="flex flex-row gap-4 items-center px-[10px] py-[5px] border-[1px] border-[#aaa] rounded-lg">
            <FontAwesome6 name="filter" color="#aaa" size={10} />
            <Text className="fadedText">Filters</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default AllocationTab;
