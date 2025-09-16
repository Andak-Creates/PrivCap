import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native";
import HeroCard from "./ui/HeroCard";

const Hero = () => {
  return (
    <ImageBackground
      source={require("@/assets/privImages/heroBg.jpg")}
      className="relative pt-[200px] pb-[150px]"
      style={{
        height: "auto",
        width: "100%",
      }}
      resizeMode="cover"
    >
      <View className="w-[60%] mx-auto">
        <Text className="text-center text-[45px] text-white font-semibold">
          Take Full Control of Your Investments and Private Portfolio
        </Text>

        <Text className="text-center text-white text-[18px] mt-[10px]">
          From real-time performance tracking to ownership transfers and
          in-depth analytics, everything you need to manage your investments is
          right here.
        </Text>
      </View>

      <View className="w-auto flex flex-row mx-auto mt-[30px] gap-6">
        {/* Start trading */}
        <TouchableOpacity className="py-[10px] flex flex-row gap-2 justify-center rounded-lg items-center px-[25px] w-fit h-fit bg-white">
          <Text className="">Start Trading</Text>
          <FontAwesome6 name="arrow-right" size={15} color="black" />
        </TouchableOpacity>

        {/* View Portfolio */}
        <TouchableOpacity className="py-[10px]  rounded-lg px-[25px] w-fit h-fit bg-transparent border-[1px] border-white">
          <Text className="defaultText">View Portfolio</Text>
        </TouchableOpacity>
      </View>

      <View className="w-full flex flex-row justify-between mt-[100px] px-[30px]">
        <HeroCard
          icon={"chart"}
          title={"Portfolio Monitoring"}
          desc={
            "track your Equity Portfolio in real time with live performance updates, detailed analytics, and intuitive visual reports. stay informed at every step and make data-driven decisions with confidence."
          }
        />

        <HeroCard
          icon={"chart"}
          title={"Portfolio Monitoring"}
          desc={
            "track your Equity Portfolio in real time with live performance updates, detailed analytics, and intuitive visual reports. stay informed at every step and make data-driven decisions with confidence."
          }
        />

        <HeroCard
          icon={"chart"}
          title={"Portfolio Monitoring"}
          desc={
            "track your Equity Portfolio in real time with live performance updates, detailed analytics, and intuitive visual reports. stay informed at every step and make data-driven decisions with confidence."
          }
        />
      </View>
    </ImageBackground>
  );
};

export default Hero;
