import { Tabs } from "expo-router";
import React from "react";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }}></Tabs.Screen>

      <Tabs.Screen
        name="add_exercise"
        options={{ title: "Add Exercise" }}
      ></Tabs.Screen>
    </Tabs>
  );
}
