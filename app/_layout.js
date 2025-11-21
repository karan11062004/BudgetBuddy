import { Slot, router } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

function _layout(props) {
    useEffect(() => {
    }, []);
    return (
        <View className="bg-gray-200 flex-1">
            <Slot />
        </View>
    );
}

export default _layout;
