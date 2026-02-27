import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import BottomTabs from "./src/navigation/BottomTabs";
import AuthStack from "./src/navigation/AuthStack";

export default function App() {
  return (
    <NavigationContainer>
      {/* <BottomTabs /> */}
      <AuthStack />
    </NavigationContainer>
  )
}
