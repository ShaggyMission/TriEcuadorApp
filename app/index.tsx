import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    // Redirige a la pantalla 'home' después de 3 segundos
    const timer = setTimeout(() => {
      router.replace("/home");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Logo de la FEF */}
      <Image
        source={require("../assets/images/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>Selección Ecuatoriana</Text>
      <Text style={styles.subtitle}>¡La Tri de mi corazón! 🇪🇨</Text>
      
      {/* Indicador de carga animado debajo del texto */}
      <ActivityIndicator size="large" color="#0033A0" style={{ marginTop: 30 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFD100", // Amarillo FEF
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#0033A0", // Azul FEF
    marginTop: 25,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#D52B1E", // Rojo FEF
    marginTop: 10,
  },
});