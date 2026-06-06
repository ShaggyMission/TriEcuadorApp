import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Encabezado con Logo */}
      <Image
        source={require("../assets/images/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>Federación Ecuatoriana de Fútbol</Text>

      {/* Tarjeta de Información */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Ficha Técnica</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>🇪🇨 Apodo:</Text>
          <Text style={styles.infoValue}>La Tri</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>⚽ Confederación:</Text>
          <Text style={styles.infoValue}>CONMEBOL</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>👨‍✈️ Capitán Histórico:</Text>
          <Text style={styles.infoValue}>Enner Valencia</Text>
        </View>

        <Text style={styles.sectionTitle}>🏆 Mundialistas:</Text>
        <Text style={styles.mundialesText}>2002 • 2006 • 2014 • 2022</Text>
      </View>

      <Text style={styles.footer}>¡Orgullo Ecuatoriano! 💛💙❤️</Text>
    </ScrollView>
  );
}

// ⚠️ ESTA ES LA PARTE QUE DEBE ESTAR COMPLETA PARA QUE SE QUITEN LAS LÍNEAS ROJAS:
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 24,
    backgroundColor: "#F4F6F9",
  },
  logo: {
    width: 140,
    height: 140,
    resizeMode: "contain",
    marginTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#0033A0",
    marginVertical: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
    paddingBottom: 5,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between", // Aquí corregí un pequeño typo de la respuesta anterior
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111",
    flex: 1,
    textAlign: "right",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0033A0",
    marginTop: 15,
    marginBottom: 5,
  },
  mundialesText: {
    fontSize: 16,
    color: "#444",
    fontWeight: "500",
    letterSpacing: 1,
  },
  footer: {
    marginTop: 40,
    fontSize: 16,
    fontWeight: "bold",
    color: "#D52B1E",
  },
});