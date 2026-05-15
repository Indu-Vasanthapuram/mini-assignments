import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "../src/constants/colors";

const data = [
  { id: 1, day: "Mon", date: 20, subject: "Data Structures in C++", topics: "Arrays, Traversal" },
  { id: 2, day: "Tue", date: 21, subject: "Database Management Systems", topics: "ER Diagram, Keys" },
  { id: 3, day: "Wed", date: 22, subject: "Operating Systems", topics: "Process, Threads" },
  { id: 4, day: "Thu", date: 23, subject: "Computer Networks", topics: "OSI Model, TCP/IP" },
  { id: 5, day: "Fri", date: 24, subject: "C++ STL", topics: "Vector, List" },
  { id: 6, day: "Sat", date: 25, subject: "Aptitude", topics: "Percentages, Profit & Loss" },
];

export default function Screen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={22} />
        <Text style={styles.title}>Mini Assignments</Text>

        <View style={styles.rightIcons}>
          <View>
            <Ionicons name="notifications-outline" size={22} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </View>

          <Image
            source={{ uri: "https://i.pravatar.cc/100" }}
            style={styles.avatar}
          />
        </View>
      </View>

      {/* LIST */}
      <FlatList
        data={data}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/assignment/${item.id}`)}
          >
            <View style={styles.left}>
              <Text style={styles.day}>{item.day}</Text>
              <Text style={styles.date}>{item.date}</Text>
              <Text style={styles.month}>May</Text>
            </View>

            <View style={styles.divider} />

            <View style={{ flex: 1 }}>
              <Text style={styles.subject}>{item.subject}</Text>
              <Text style={styles.topics}>Topics: {item.topics}</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F2F1FF", padding: 16 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  title: { fontWeight: "bold", fontSize: 18 },

  rightIcons: { flexDirection: "row", alignItems: "center", gap: 12 },

  avatar: { width: 32, height: 32, borderRadius: 16 },

  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 5,
  },

  badgeText: { color: "#fff", fontSize: 10 },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: "center",
  },

  left: { width: 60, alignItems: "center" },
  day: { color: COLORS.primary },
  date: { fontSize: 24, fontWeight: "bold", color: COLORS.primary },
  month: { fontSize: 12, color: "#6B7280" },

  divider: { width: 1, height: "100%", backgroundColor: "#eee", marginHorizontal: 10 },

  subject: { fontWeight: "bold" },
  topics: { color: COLORS.primary },

});