import { View, Text, Image } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import Carousel from "react-native-reanimated-carousel";
import { sliderImages } from "../constants";
import React from 'react'
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function ImageSlider() {
    const width = wp(100);

    return (
        <GestureHandlerRootView style={{ flex: 1, alignItems: 'center'}}>
            <Carousel
                loop
                width={width}
                height={hp(25)}
                autoPlay={true}
                data={sliderImages}
                scrollAnimationDuration={1000}
                autoPlayInterval={4000}
                mode="parallax"
                modeConfig={{
                    parallaxScrollingScale: 0.9,    
                    parallaxScrollingOffset: 50,
                    parallaxAdjacentItemOpacity: 0.8,  
                }}
                renderItem={({ item, animationValue }) => (
                  <ItemCard item={item} animationValue={animationValue} />
                )}
            />
        </GestureHandlerRootView>
    );
}

const ItemCard = React.memo(({ item }) => {
    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 30,
            overflow: 'hidden',
            marginHorizontal: 10 
        }}>
            <Image
                source={item}
                style={{
                    width: '120%',
                    height: '100%',
                    resizeMode: 'cover'
                }}
            />
        </View>
    );
});
