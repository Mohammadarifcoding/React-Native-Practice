import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { s, vs } from "react-native-size-matters";

const MeditationsPage = () => {
  return (
    <SafeAreaView>
      <View
        style={{ marginTop: vs(30), paddingHorizontal: s(2) }}
        className=" px-4"
      >
        <Text className="text-2xl font-semibold ">Meditations</Text>
        <Text className="mt-2">Explore different types of meditations</Text>
      </View>
    </SafeAreaView>
  );
};

export default MeditationsPage;
