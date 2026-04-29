import { StatusBar } from "expo-status-bar";
import { Image, Text, View } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicon from "react-native-vector-icons/Ionicons";
import ImageSlider from "../components/ImageSlider";
import BodyParts from "../components/BodyParts";

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-white flex space-y-5 edges={['top']}">
      <StatusBar style="dark" />
      {}
      <View className="flex-row justify-between items-center mx-5">
        <View className="space-y-2">
          <Text
            style={{ fontSize: hp(4.5) }}
            className="font-bold tracking-wider text-neutral-700"
          >
            Ready to
          </Text>
          <Text
            style={{ fontSize: hp(4.5) }}
            className="font-bold tracking-wider text-rose-500"
          >
            Workout
          </Text>
        </View>
        <View className="flex justify-center items-center space-y-2">
          <Image
            source={require("../assets/images/avatar.png")}
            style={{ height: hp(6), width: wp(10) }}
            className="rounded-full"
          />
          <View
            className="bg-neutral-200 rounded-full flex justify-center items-center"
            style={{ height: hp(5.5), width: hp(5.5) }}
          >
            <Ionicon name="notifications" size={30} color="gray" />
          </View>
        </View>
      </View>

      {/*image slider */}
      <View style={{height: hp(25)}} className="mb-4">
        <ImageSlider />
      </View>
      <View className="flex-1">
        <BodyParts/>
      </View>
    </SafeAreaView>
  );
}
