import Hero from "@/components/Home-page/Hero";
import InvestmentMarket from "@/components/Home-page/InvestmentMarket";
import MarketInsights from "@/components/Home-page/MarketInsights";
import ProfileOverview from "@/components/Home-page/ProfileOverview";

import React from "react";
import { ScrollView, View } from "react-native";

const Home = () => {
  return (
    <View className="relative h-[100vh] w-full bg-[white]">
      {/* Content */}
      <ScrollView className="z-1">
        {/* Hero section */}
        <Hero />

        {/* Profile Overview */}
        <ProfileOverview />

        {/* Market Insights */}
        <MarketInsights />

        {/* Investment Market Place */}
        <InvestmentMarket />
      </ScrollView>
    </View>
  );
};

export default Home;
