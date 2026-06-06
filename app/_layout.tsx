import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function Layout() {
  return (
    <>
      {/* Ocultamos el header nativo para usar nuestro propio diseño */}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="home" />
      </Stack>
      {/* Mantiene los iconos de la batería y hora visibles arriba */}
      <StatusBar style="auto" />
    </>
  );
}