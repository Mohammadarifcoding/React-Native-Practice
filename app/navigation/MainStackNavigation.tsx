import React, { useState } from 'react';

function MainStackNavigator() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <Stack.Screen name="(screens)/TestingPage" />

      <Stack.Screen
        name="(screens)/ContactUserScreen"
        getId={({ params }) => String(Date.now())}
        options={{
          headerShown: false,
          // headerTitle: (props) => (
          //   <Text className="text-xl font-bold text-center border-0 outline-0 ">
          //     Contact Us
          //   </Text>
          // ),
          // headerRight: () => (
          //   <Button
          //     onPress={() => setCount((c) => c + 1)}
          //     title="Update count"
          //   />
          // ),
          // headerLeft: () => (
          //   <Button
          //     onPress={() => setCount((c) => c + 1)}
          //     title="Update count"
          //   />
          // ),
          // headerBackTitle: ' fdsfsdf',
        }}
      />
      <Stack.Screen name="(screens)/MeditationsPage" />
      <Stack.Screen name="(screens)/IntroScreen" /> */}
    </>
  );
}
export default MainStackNavigator;
