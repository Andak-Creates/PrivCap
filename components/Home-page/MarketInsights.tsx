import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import ActivityCard from "./ui/ActivityCard";
import OverviewCard from "./ui/OverviewCard";

const MarketInsights = () => {
  return (
    <View className="pb-[100px] px-[30px] bg-black">
      <Text className="defaultText text-center text-[40px]">
        Market Insights
      </Text>
      <Text className="text-[#FDFDFD] text-[16px] text-center mt-[10px]">
        Access up-to-the-minute data and insights to navigate private market
        opportunities with confidence.
      </Text>

      <View className="flex flex-row justify-between items-center mt-[50px]">
        {/* Insight overview Cards */}
        <OverviewCard
          title="Private Equity Market Growth"
          value={"$10.8T"}
          trend="arrow-trend-up"
          trendValue={"+18.2%"}
          platform="Triber Platform Market"
        />

        <OverviewCard
          title="Average Hold Period"
          value={"5.8 years"}
          trend="arrow-trend-up"
          trendValue={"+18.2%"}
          platform="Coumpound to previous year"
        />

        <OverviewCard
          title="Active Funds"
          value={"8,892+"}
          trend="arrow-trend-up"
          trendValue={"+18.2%"}
          platform="Globally active PE funds"
        />

        <OverviewCard
          title="Transaction Volume"
          value={"$1.1T"}
          trend="arrow-trend-down"
          trendValue={"-5.5%"}
          platform="Globally active PE funds"
        />
      </View>

      <View className="mt-[50px]">
        <View className="flex flex-row justify-between">
          <Text className="defaultText text-[25px]">
            Recent Market Activity
          </Text>
          <TouchableOpacity className="px-[15px] py-[10px] bg-white w-fit rounded-lg flex flex-row gap-2 items-center">
            <Text>View all </Text>
            <FontAwesome6 name="arrow-right" size={15} color="black" />
          </TouchableOpacity>
        </View>

        <View className="flex flex-col gap-[30px] mt-[20px]">
          <ActivityCard />

          <ActivityCard />

          <ActivityCard />
        </View>
      </View>
    </View>
  );
};

export default MarketInsights;
