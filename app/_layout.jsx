import { ExerciseProvider } from "@/context/exercise";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ExerciseProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </ExerciseProvider>
  );
}
