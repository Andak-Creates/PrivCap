import { FontAwesome6 } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";

const Navigate = () => {
  return (
    <View
      className="fixed top-2 left-1/2 translate-x-[-50%] z-20
    py-[10px] px-[40px] rounded-full
     w-[90%] mx-auto bg-black flex flex-row justify-between items-center shadow-lg shadow-zinc-600"
    >
      <View className="flex flex-row gap-6 items-center h-[100%]">
        {/* Logo */}
        <View className="flex flex-row items-center gap-1">
          <View className="h-[50px] w-[50px] relative overflow-hidden">
            <Image
              source={require("../assets/privImages/logo2.png")}
              style={{ width: 50, height: 50 }}
              className="absolute object-cover"
              resizeMode="contain"
            />
          </View>
          <Text className="text-blue text-[25px] text-white">PrivCap</Text>
        </View>

        <View className="flex flex-row items-center ml-[15px]">
          <TextInput
            className=" border border-white px-[10px] py-[5px] rounded-lg"
            placeholder="Search..."
            placeholderTextColor={"#aaa"}
          />
        </View>
      </View>

      {/* Navigation Links */}
      <View className="flex flex-row gap-12">
        <Link href={"/(user-tab)/Home"} asChild>
          <TouchableOpacity>
            <Text className="defaultText">Home</Text>
          </TouchableOpacity>
        </Link>

        <Link href={"/(user-tab)/Portfolio"} asChild>
          <TouchableOpacity className="flex flex-row items-center gap-1">
            <Text className="defaultText">Portfolio</Text>
            <FontAwesome6 name="angle-down" size={10} color="white" />
          </TouchableOpacity>
        </Link>

        <Link href={"/(user-tab)/Marketplace"} asChild>
          <TouchableOpacity className="flex flex-row items-center gap-1">
            <Text className="defaultText">Marketplace</Text>
            <FontAwesome6 name="angle-down" size={10} color="white" />
          </TouchableOpacity>
        </Link>

        <Link href={"/(user-tab)/Analytics"} asChild>
          <TouchableOpacity className="defaultText">Analytics</TouchableOpacity>
        </Link>
      </View>

      {/* Notifications and Profile */}
      <View className="flex flex-row gap-6 items-center">
        <View>
          <FontAwesome6 name="bell" size={20} color="white" />
        </View>

        <TouchableOpacity className="px-[25px] py-[4px] rounded-md bg-white">
          <Text className="text-black">Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Navigate;
