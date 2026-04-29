import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { ScrollView } from 'react-native-virtualized-view';
import { fetchExercisesByBodypart } from '../api/exerciseDB';
import { bodyParts } from '../constants';
import Ionicon from "react-native-vector-icons/Ionicons";
import ExerciseList from '../components/ExerciseList';

export default function Exercises() {
    const router = useRouter();
    const item = useLocalSearchParams(); 
    const [exercises, setExercises] = useState([]);

    const currentBodyPart = bodyParts.find(bp => bp.name === item?.name);
    const imageSource = currentBodyPart?.image;

    useEffect(() => {
        if (item?.name) {
            getExercises(item.name);
        }
    }, [item?.name]);

    const getExercises = async (bodypart) => {
        try {
            const response = await fetch('https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json');
            const allExercises = await response.json();
            const category = bodypart.toLowerCase();

            const muscleMapping = {
                'back': ['lats', 'middle back', 'lower back', 'traps'],
                'cardio': ['cardiovascular system'],
                'chest': ['chest'],
                'lower arms': ['forearms'],
                'lower legs': ['calves'],
                'neck': ['neck'],
                'shoulders': ['shoulders', 'traps'],
                'upper arms': ['biceps', 'triceps'],
                'upper legs': ['quadriceps', 'hamstrings', 'glutes'],
                'waist': ['abdominals']
            };

            const relevantMuscles = muscleMapping[category] || [category];

            const filteredData = allExercises.filter(ex => {
                const combinedMuscles = [
                    ...(ex.primaryMuscles || []), 
                    ...(ex.secondaryMuscles || [])
                ].map(m => m.toLowerCase());

                return relevantMuscles.some(targetMuscle => 
                    combinedMuscles.some(exMuscle => exMuscle.includes(targetMuscle))
                );
            });
        
            setExercises(filteredData);
        } catch (error) {
          console.error("Fehler beim Laden der neuen DB:", error);
          }
    };

    if (!item?.name) return null;

    return (
        <View className="flex-1 bg-white">
            <StatusBar style="light" />

            <TouchableOpacity 
                onPress={() => router.back()}
                className="absolute bg-rose-500 rounded-full flex justify-center items-center"
                style={{ 
                    height: hp(5), 
                    width: hp(5), 
                    marginTop: hp(7), 
                    marginLeft: wp(4),
                    zIndex: 20
                }}
            >
            <Ionicon name="caret-back-outline" size={30} color="white" />
            </TouchableOpacity>

            <ScrollView className="flex-1">
                <View>
                    <Image
                        source={imageSource}
                        style={{ width: wp(100), height: hp(45) }}
                        className="rounded-b-[40px]"
                    />
                </View>

                <View className="mx-4 mt-4 space-y-3">
                    <Text style={{ fontSize: hp(3) }} className="font-semibold text-neutral-700 capitalize">
                        {item.name} Exercises
                    </Text>
                    <View className="mb-10">
                        <ExerciseList data={exercises}/>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}