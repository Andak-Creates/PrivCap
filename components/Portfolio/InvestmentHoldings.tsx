import React from "react";
import { Text, View } from "react-native";
import HoldingsCard from "./ui/HoldingsCard";

const InvestmentHoldings = () => {
  return (
    <View className="w-full mt-[30px]">
      <Text className="text-[35px] defaultText">Investment Holdings</Text>
      <Text className="defaultText">
        Track your current private equity investments and performance at a
        glance
      </Text>

      <View className="flex flex-col gap-6 mt-[20px]">
        <HoldingsCard
          company="Healthcare Growth Partners"
          status="Active"
          tag="Technology"
          currentValue="$1,423,000"
          invested="$1,000,000"
          performanceValue="+22.5%"
          trend="arrow-trend-up"
        />

        <HoldingsCard
          company="TechVenture Fund II"
          status="Active"
          tag="Healthcare"
          currentValue="$1,423,000"
          invested="$1,000,000"
          performanceValue="+22.5%"
          trend="arrow-trend-up"
        />

        <HoldingsCard
          company="RealEstate Development CO"
          status="Under performing"
          tag="Real Estate"
          currentValue="$1,423,000"
          invested="$1,000,000"
          performanceValue="-22.5%"
          trend="arrow-trend-down"
        />

        <HoldingsCard
          company="TechVenture Fund II"
          status="Active"
          tag="Healthcare"
          currentValue="$1,423,000"
          invested="$1,000,000"
          performanceValue="+22.5%"
          trend="arrow-trend-up"
        />
      </View>
    </View>
  );
};

export default InvestmentHoldings;
