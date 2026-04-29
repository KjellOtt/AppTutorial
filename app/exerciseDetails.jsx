import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import Ionicon from "react-native-vector-icons/Ionicons";
import { StatusBar } from 'expo-status-bar';

export default function ExerciseDetails() {
    const item = useLocalSearchParams();
    const router = useRouter();

    const imageBaseUrl = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
    const imagePath = item?.images?.split ? item.images.split(',')[0] : item?.images?.[0];const instructions = item?.instructions?.split ? item.instructions.split(',') : (item?.instructions || []);
    const fullImageUrl = imagePath ? `${imageBaseUrl}${imagePath}` : null;
    
    return (
        <ScrollView className="flex-1 bg-white" showsVerticalScrollIndicator={false}>
            <StatusBar style="dark" />
            
            <View className="shadow-md bg-neutral-200 rounded-b-[40px]">
                <Image 
                    source={{uri: fullImageUrl}}
                    contentFit='cover'
                    style={{width: wp(100), height: hp(45)}}
                    className="rounded-b-[40px]"
                />
                
                <TouchableOpacity 
                    onPress={() => router.back()}
                    className="absolute bg-rose-500 rounded-full flex justify-center items-center"
                    style={{ height: hp(5), width: hp(5), marginTop: hp(7), marginLeft: wp(4) }}
                >
                    <Ionicon name="caret-back-outline" size={30} color="white" />
                </TouchableOpacity>
            </View>

            <View className="mx-4 mt-5 space-y-3">
                <Text style={{fontSize: hp(3.5)}} className="font-bold text-neutral-800 capitalize">
                    {item.name}
                </Text>

                <View className="flex-row space-x-2">
                    <View className="bg-neutral-100 px-3 py-1 rounded-full">
                        <Text className="text-neutral-600 capitalize">Level: {item.level}</Text>
                    </View>
                    <View className="bg-neutral-100 px-3 py-1 rounded-full">
                        <Text className="text-neutral-600 capitalize">{item.equipment}</Text>
                    </View>
                </View>

                <View className="mt-2">
                    <Text style={{fontSize: hp(2)}} className="font-bold text-neutral-800">
                        Primary Muscles
                    </Text>
                    <Text className="text-neutral-600 capitalize">
                        {item.primaryMuscles}
                    </Text>
                </View>

                <View className="mt-4 pb-10">
                    <Text style={{fontSize: hp(2.5)}} className="font-bold text-neutral-800 mb-2">
                        Instructions
                    </Text>
                    {
                        instructions?.map((step, index) => (
                            <View key={index} className="flex-row space-x-2 mb-2">
                                <Text className="font-bold text-neutral-700">{index + 1}.</Text>
                                <Text className="text-neutral-600 flex-1">{step.trim()}</Text>
                            </View>
                        ))
                    }
                </View>
            </View>
        </ScrollView>
    )
}
