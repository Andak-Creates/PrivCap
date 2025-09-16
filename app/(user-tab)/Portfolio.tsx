import InvestmentHoldings from "@/components/Portfolio/InvestmentHoldings";
import Performance from "@/components/Portfolio/Performance";
import OverviewCard from "@/components/Portfolio/ui/OverviewCard";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const Portfolio = () => {
  const tabs = [
    { key: "holdings", label: "Holdings" },
    { key: "performance", label: "Performance" },
    { key: "distribution", label: "Distribution" },
  ] as const;

  type tabKey = (typeof tabs)[number]["key"];
  const [activeTab, setActiveTab] = useState<tabKey>("holdings");

  return (
    <ScrollView className="py-[100px] px-[30px] bg-black w-full">
      <View>
        <Text className="defaultText text-[40px]">Investment Portfolio</Text>
        <Text className="defaultText">
          Easily monitor and manage your private equity investments with real
          time insights.
        </Text>
      </View>

      <View className="flex flex-row justify-between mt-[30px]">
        {/* Portfolio Overview */}
        <OverviewCard
          title="Investment Value"
          icon="dollar"
          value="$6.52M"
          trend="arrow-trend-up"
          bottomText="18.2% since last quarter"
        />

        <OverviewCard
          title="Total Invested"
          icon="chart-pie"
          value="$7.90M"
          bottomText="Across 4 active investments"
        />

        <OverviewCard
          title="Unrealized Gains"
          icon="arrow-trend-up"
          valueColor="green"
          value="$892K"
          bottomText="+13.7% Overall return"
        />

        <OverviewCard
          title="Average IRR"
          icon="calendar-days"
          value="24.1%"
          bottomText="Annualized return rate"
        />
      </View>

      {/* Sections */}
      <View className="mt-[40px]">
        {/* Tab buttons */}
        <View className="flex flex-row gap-6 mb-[30px]">
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              className={`py-[5px] px-[15px]  border-[1px] rounded-lg ${
                activeTab === tab.key ? "bg-white" : "border-[#C4C4C452]"
              }`}
            >
              <Text
                className={activeTab === tab.key ? "text-black" : "text-white"}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab contents */}
        {activeTab === "holdings" && <InvestmentHoldings />}
        {activeTab === "performance" && <Performance />}
        {activeTab === "distribution" && (
          <Text className="text-white">
            Distribution content coming soon...
          </Text>
        )}
      </View>
    </ScrollView>
  );
};

export default Portfolio;
