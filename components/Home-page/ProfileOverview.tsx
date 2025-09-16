import React from "react";
import { Text, View } from "react-native";
import HoldingsCard from "./ui/HoldingsCard";
import OverviewCard from "./ui/OverviewCard";

const ProfileOverview = () => {
  return (
    <View className="py-[100px] px-[30px] bg-black">
      <Text className="defaultText text-center text-[40px]">
        Profile Overview
      </Text>
      <Text className="semiFadedText text-[16px] text-center mt-[10px]">
        Stay on top of your private equity investments with live performance
        updates and detailed insights.
      </Text>

      <View className="flex flex-row justify-between mt-[50px] ">
        <OverviewCard
          title={"Total Investment"}
          icon={"dollar"}
          value={"10m"}
        />

        <OverviewCard title={"Current Value"} icon={"dollar"} value={"10m"} />

        <OverviewCard title={"Total Return"} icon={"dollar"} value={"10m"} />

        <OverviewCard title={"Investment"} icon={"dollar"} value={"10m"} />
      </View>

      {/* Current Holdings */}
      <View className="mt-[30px]">
        <Text className="defaultText text-[25px] mt-[20px]">
          Current Holdings
        </Text>

        <View className="flex flex-col gap-[30px] mt-[20px]">
          {/* Holdings Cards */}
          <HoldingsCard />

          <HoldingsCard />

          <HoldingsCard />

          <HoldingsCard />
        </View>
      </View>
    </View>
  );
};

export default ProfileOverview;
