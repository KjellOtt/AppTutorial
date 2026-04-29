import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { bodyParts } from '../constants';
import ImageSlider from './ImageSlider';
import { useRouter } from 'expo-router';

export default function BodyParts() {
    const router = useRouter();
  return (
    <View className="mx-4 flex-1">
        <Text style={{fontSize:hp(3)}} className="font-semibold text-neutral-700 mb-5">Exercises</Text>
            <FlatList
                data={bodyParts}
                numColumns={2}
                keyExtractor={item => item.name}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 50, paddingTop: 20}}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                renderItem={({ item, index }) => <BodyPartCard router={router} index={index} item={item} />}
            />
    </View>
  )
}

const BodyPartCard = ({item, router, index})=>{
    const handlePress = ()=>{
        const path = `/exercises?name=${encodeURIComponent(item.name)}`;
    
        console.log("Navigiere zu:", path);
        router.push(path);
    };

    return(
        <TouchableOpacity 
        onPress={handlePress}
            style={{width: wp(44), height: wp(52)}}
            className="flex justify-end p-4 mb-4">
            <Image
                source={item.image}
                resizeMode='cover'
                style={{width: wp(44), height: wp(52)}}
                className="rounded-[35px] absolute"
            />
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.9)']}
                style={{width: wp(44), height: wp(15)}}
               start={{x: 0.5, y: 0}}
               end={{x: 0.5, y: 1}}
                className="absolute bottom-0 rounded-b-[35px]"
            />
            <Text style={{fontSize: hp(2.3)}} className="text-white font-semi-bold text-center tracking-wide">
            {item?.name} </Text>
        </TouchableOpacity>
    )
}