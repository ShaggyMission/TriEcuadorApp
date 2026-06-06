import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function EnnerScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.replace("/home")}>
        <Text style={styles.backButtonText}>⬅ Volver al Inicio</Text>
      </TouchableOpacity>

      <View style={styles.headerContainer}>
        <Text style={styles.title}>Enner Valencia</Text>
        <Text style={styles.subtitle}>¿Héroe o Villano de La Tri? 🇪🇨</Text>
      </View>

      <View style={[styles.card, styles.loveCard]}>
        <Text style={styles.cardTitle}>❤️ Lo que hizo bien (El Héroe)</Text>
        
        <Text style={styles.bulletItem}>
          ⚽ <Text style={styles.boldText}>Goleador Histórico:</Text> Es el máximo anotador en la historia de la Selección Ecuatoriana.
        </Text>
        <Text style={styles.bulletItem}>
          🌍 <Text style={styles.boldText}>Mundiales:</Text> Nos hizo gritar goles clave en Brasil 2014 y Qatar 2022. ¡Se echó el equipo al hombro!
        </Text>
        <Text style={styles.bulletItem}>
          🏃‍♂️ <Text style={styles.boldText}>Esfuerzo:</Text> Nadie puede dudar de su entrega física y su liderazgo como capitán dentro del camerino.
        </Text>
      </View>

      <View style={[styles.card, styles.hateCard]}>
        <Text style={styles.cardTitle}>💔 Lo que se le critica (El Villano)</Text>
        
        <Text style={styles.bulletItem}>
          ❌ <Text style={styles.boldText}>Penales Cruciales:</Text> Fallos en momentos clave (como el penal contra Argentina en la Copa América) que dejaron al país con el corazón roto.
        </Text>
        <Text style={styles.bulletItem}>
          📉 <Text style={styles.boldText}>Rachas Sequía:</Text> Ha tenido momentos largos sin marcar goles con la selección, lo que desespera a la hinchada.
        </Text>
        <Text style={styles.bulletItem}>
          🗣️ <Text style={styles.boldText}>Presión de la Hinchada:</Text> La eterna comparación con el "Chucho" Benítez o Agustín Delgado hace que se le exija el doble.
        </Text>
      </View>

      <View style={styles.conclusionCard}>
        <Text style={styles.conclusionText}>
          Al final, el fútbol es pasión. Enner es un jugador histórico que, con sus luces y sombras, ha dejado la vida por la camiseta tricolor. 💛💙❤️
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#F4F6F9",
  },
  backButton: {
    marginTop: 40,
    marginBottom: 20,
    alignSelf: "flex-start",
  },
  backButtonText: {
    color: "#0033A0",
    fontSize: 16,
    fontWeight: "bold",
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0033A0",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    fontStyle: "italic",
    marginTop: 5,
  },
  card: {
    width: "100%",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  loveCard: {
    backgroundColor: "#E8F5E9", 
    borderLeftWidth: 5,
    borderLeftColor: "#2E7D32",
  },
  hateCard: {
    backgroundColor: "#FFEBEE", 
    borderLeftWidth: 5,
    borderLeftColor: "#C62828",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  bulletItem: {
    fontSize: 15,
    color: "#444",
    marginBottom: 10,
    lineHeight: 22,
  },
  boldText: {
    fontWeight: "bold",
    color: "#000",
  },
  conclusionCard: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DDD",
  },
  conclusionText: {
    textAlign: "center",
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
});