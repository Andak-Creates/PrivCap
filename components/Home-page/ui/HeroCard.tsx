import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

type HeroProps = {
  icon: string;
  title: string;
  desc: string;
};

const HeroCard = ({ icon, title, desc }: HeroProps) => {
  return (
    <View
      className="bg-black flex flex-col justify-center items-center
    w-[350px] rounded-lg
    py-[10px] px-[20px] shadow-xl shadow-zinc-500"
    >
      <View
        className="bg-white w-fit h-fit rounded-md
      px-[15px]
       py-[10px]"
      >
        <FontAwesome6 name={icon} color="black" />
      </View>

      <View className="mt-[10px]">
        <Text className="text-[18px] text-white text-center">{title}</Text>
        <Text className="text-white border-white text-center text-[10px] mt-[5px]">
          {desc}
        </Text>
      </View>
    </View>
  );
};

export default HeroCard;
