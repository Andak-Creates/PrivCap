import { FontAwesome6 } from "@expo/vector-icons";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import AllocationTab from "./tabs/AllocationTab";
import PerformanceTab from "./tabs/PerformanceTab";
import ReturnsTab from "./tabs/ReturnsTab";
import RiskAnalysisTab from "./tabs/RiskAnalysisTab";
import OverviewCard from "./ui/OverviewCard";

const Performance = () => {
  const tabs = [
    { key: "performance", label: "Performance" },
    { key: "allocation", label: "Allocation" },
    { key: "riskAnalysis", label: "Risk Analysis" },
    { key: "returns", label: "Returns" },
  ] as const;

  type tabKey = (typeof tabs)[number]["key"];
  const [activeTab, setActiveTab] = useState<tabKey>("performance");

  return (
    <View className="w-full mt-[30px]">
      <View className="mt-[20px] flex flex-row justify-between items-center">
        {/* Filter and export button */}
        <View>
          {/* Filters */}
          <View className="flex flex-row gap-6">
            <TouchableOpacity
              className="flex flex-row justify-between 
              items-center px-[15px] py-[10px] border-[1px] border-white rounded-lg w-[150px]"
            >
              <Text className="defaultText">1 year</Text>
              <FontAwesome6 name="angle-down" size={10} color="white" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex flex-row justify-between 
              items-center px-[15px] py-[10px] border-[1px] border-white rounded-lg w-[150px]"
            >
              <Text className="defaultText">Bar Chart</Text>
              <FontAwesome6 name="angle-down" size={10} color="white" />
            </TouchableOpacity>
          </View>
        </View>
        {/* Export Button */}
        <View>
          <TouchableOpacity
            className="flex flex-row justify-between 
              items-center px-[15px] py-[10px] border-[1px] border-white rounded-lg w-[150px]"
          >
            <FontAwesome6 name="download" size={15} color="white" />
            <Text className="defaultText">Export</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Performance Overview */}
      <View className="cardHolder">
        <OverviewCard
          title="Total Return"
          icon="arrow-trend-up"
          value="+28.4%"
          valueColor={"green"}
          bottomText="vs +16.8% benchmark"
        />

        <OverviewCard
          title="Annualized IRR"
          icon="bullseye"
          value="18.4%"
          bottomText="Above target of 14%"
        />

        <OverviewCard
          title="Alpha Generated"
          icon="wave-square"
          valueColor={"green"}
          value="+6.7%%"
          bottomText="Outperformance vs market"
        />

        <OverviewCard
          title="Votality"
          icon="chart-column"
          value="11.8%"
          bottomText="Lower than market 15.8%"
        />
      </View>

      {/* Performance Component buttons */}
      <View className="flex flex-row justify-between items-center mt-[50px]">
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            className={`py-[5px] px-[45px] border-[1px] rounded-lg ${
              activeTab === tab.key ? "bg-white" : "bg-black"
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

      {/* Tab Contents */}
      {activeTab === "performance" && <PerformanceTab />}
      {activeTab === "allocation" && <AllocationTab />}
      {activeTab === "riskAnalysis" && <RiskAnalysisTab />}
      {activeTab === "returns" && <ReturnsTab />}
    </View>
  );
};

export default Performance;
