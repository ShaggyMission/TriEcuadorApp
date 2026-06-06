import { useRouter } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("../assets/images/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>Federación Ecuatoriana de Fútbol</Text>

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

        <TouchableOpacity 
          style={styles.ennerButton} 
          onPress={() => router.replace("/enner")}
        >
          <Text style={styles.ennerButtonText}>🔍 El Debate: ¿Se ama o se odia a Enner?</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>¡Orgullo Ecuatoriano! 💛💙❤️</Text>
    </ScrollView>
  );
}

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
    justifyContent: "space-between", 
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
  ennerButton: {
    backgroundColor: "#FFD100",
    padding: 12,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },
  ennerButtonText: {
    color: "#0033A0",
    fontWeight: "bold",
    fontSize: 14,
  },
  footer: {
    marginTop: 40,
    fontSize: 16,
    fontWeight: "bold",
    color: "#D52B1E",
  },
});