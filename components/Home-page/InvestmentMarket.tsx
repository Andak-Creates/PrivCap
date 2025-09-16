import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { Text, TextInput, View } from "react-native";
import InvestmentOppCard from "./ui/InvestmentOppCard";

const InvestmentMarket = () => {
  return (
    <View className="pb-[100px] px-[30px] bg-black ">
      <Text className="text-center text-[40px] defaultText">
        Investment Marketplace
      </Text>
      <Text className="semiFadedText text-[16px] text-center mt-[10px]">
        Access up-to-the-minute data and insights to navigate private market
        opportunities with confidence
      </Text>

      {/* Explore Opportunities */}
      <View className="mt-[50px]">
        <Text className="defaultText text-[30px]">
          Explore Investment Opportunities
        </Text>

        <View className="flex flex-row justify-between items-center mt-[30px]">
          <View className="flex flex-row gap-2 items-center cardBackground px-[10px] py-[5px] rounded-lg w-fit">
            <FontAwesome6 name="magnifying-glass" color="#aaa" size={16} />
            <TextInput
              className="w-[550px]"
              placeholder="Search companies, sectors, or stages...."
              placeholderTextColor={"#aaa"}
            />
          </View>

          <View className="flex flex-row gap-2">
            <View className="flex flex-row gap-2 items-center cardBackground px-[10px] py-[5px] rounded-lg w-fit">
              <View className="flex flex-row gap-2 items-center w-[250px]">
                <FontAwesome6 name="filter" color="#aaa" size={16} />
                <Text className="text-[#aaa]">Sectors</Text>
              </View>

              <FontAwesome6 name="angle-down" color="#aaa" />
            </View>

            <View className="flex flex-row gap-2 items-center cardBackground px-[10px] py-[5px] rounded-lg w-fit">
              <View className="flex flex-row gap-2 items-center w-[250px]">
                <Text className="text-[#aaa]">Sectors</Text>
              </View>

              <FontAwesome6 name="angle-down" color="#aaa" />
            </View>
          </View>
        </View>

        {/* Investment Opportunities card */}
        <View className="flex flex-col gap-[30px] mt-[20px]">
          <InvestmentOppCard />

          <InvestmentOppCard />

          <InvestmentOppCard />

          <InvestmentOppCard />
        </View>
      </View>
    </View>
  );
};

export default InvestmentMarket;
