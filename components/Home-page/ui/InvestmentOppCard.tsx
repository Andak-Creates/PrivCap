import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const InvestmentOppCard = () => {
  return (
    <TouchableOpacity className="cardStyle">
      <View className="flex flex-col gap-[10px]">
        <View>
          <Text className="defaultText text-[25px]">NextGen AI Solutions</Text>
          <Text className="defaultText mt-[5px]">
            Leading AI platform for enterprise automation
          </Text>
        </View>

        {/* Tags */}
        <View className="flex flex-row gap-2">
          <Text className="defaultText bg-[#C4C4C452]  px-[15px] py-[5px] rounded-2xl flex justify-center items-center w-fit text-[10px]">
            Artificial Intelligence
          </Text>
          <Text className="defaultText border-[1px] border-[#C4C4C452] px-[15px] py-[5px] rounded-2xl flex justify-center items-center w-fit text-[10px]">
            Series C
          </Text>
          <Text className="defaultText border-[1px] border-[#C4C4C452] px-[15px] py-[5px] rounded-2xl flex justify-center items-center w-fit text-[10px]">
            San Fransisco, CA
          </Text>
        </View>
      </View>

      <View className="flex flex-col gap-3">
        {/* Valuation */}
        <View>
          <Text className="fadedText text-[10px]">Valuation</Text>
          <Text className="defaultText">$640M</Text>
        </View>

        {/* Revenue */}
        <View>
          <Text className="fadedText text-[10px]">Revenue (TTM)</Text>
          <Text className="defaultText">$27.0M</Text>
        </View>

        {/* Growth */}
        <View className="flex flex-row items-center gap-4">
          <Text className="text-green-500">
            <FontAwesome6 name="arrow-trend-up" color="green" /> +245.2%
          </Text>

          <Text className="fadedText text-[10px]">Growth</Text>
        </View>
      </View>

      <View className="flex flex-col gap-3">
        <View>
          <Text className="fadedText text-[10px]">Price per Share</Text>
          <Text className="defaultText">$124,000</Text>
        </View>

        <View>
          <Text className="fadedText text-[10px]">Available</Text>
          <Text className="defaultText">2.5% stake</Text>
        </View>

        <View>
          <Text className="fadedText text-[10px]">Min Investment</Text>
          <Text className="defaultText">$500k</Text>
        </View>
      </View>

      <View className="flex flex-col justify-center items-center gap-[10px]">
        <TouchableOpacity className=" flex flex-row gap-2  items-center px-[10px] py-[5px] text-right bg-white rounded-lg">
          <Text>View All</Text>
          <FontAwesome6 name="arrow-right" color="black" />
        </TouchableOpacity>

        <TouchableOpacity className=" flex flex-row gap-2  items-center px-[10px] py-[5px] text-right border-[1px] border-white rounded-lg">
          <Text className="defaultText">View All</Text>
          <FontAwesome6 name="arrow-right" color="white" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default InvestmentOppCard;
