import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { FlatList } from 'react-native-gesture-handler';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import exerciseDetails from '../app/exerciseDetails';

export default function ExerciseList({data}) {
    const router = useRouter();
  return (
    <View>
        <FlatList
            data={data}
            numColumns={2}
            keyExtractor={item => item.name}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 60, paddingTop: 20}}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            renderItem={({ item, index }) => <ExerciseCard router={router} index={index} item={item} />}
        />
    </View>
  )
}

const ExerciseCard = ({item, router, index})=> {
    const imageBaseUrl = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
    const imagePath = item.images && item.images.length > 0 ? item.images[0] : null;
    const fullImageUrl = imagePath ? `${imageBaseUrl}${imagePath}` : null;

    return(
        <TouchableOpacity onPress={()=> router.push({pathname: '/exerciseDetails', params: item})} className="flex py-3 space-y-2">
            <View className="bg-neutral-200 shadow rounded-[25px]">
                <Image 
                    source={{uri: fullImageUrl}}
                    contentFit='cover'
                    style={{width: wp(44), height: wp(52)}}
                    className="rounded-[25px]"
                />
                <Text
                    style={{fontSize: hp(1.7), width: wp(40)}}
                    className="text-neutral-700 font-semibold ml-1 tracking-wide"
                    >
                    {item?.name.length>20? item.name.slice(0, 20)+'...': item.name}
                </Text>
            </View>
        </TouchableOpacity>
    )
}