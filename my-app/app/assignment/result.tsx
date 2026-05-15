import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "../src/constants/colors";

export default function Result() {
  const router = useRouter();

  // DYNAMIC SCORE
  const score = 8;
  const total = 10;

  const accuracy = `${(score / total) * 100}%`;

  return (
    <ScrollView
  style={styles.container}
  contentContainerStyle={{
    paddingBottom: 40,
  }}
  showsVerticalScrollIndicator={false}
>
      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons
          name="arrow-back"
          size={28}
          color={COLORS.dark}
        />

        <Text style={styles.headerTitle}>
          Assignment Completed
        </Text>

        <View style={{ width: 28 }} />
      </View>

      {/* CONFETTI */}
      <View style={styles.confettiContainer}>
        {Array.from({ length: 18 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.confetti,
              {
                top: Math.random() * 140,
                left: Math.random() * 320,
                backgroundColor: [
                  "#22C55E",
                  "#F59E0B",
                  "#5B4FE9",
                  "#3B82F6",
                  "#EF4444",
                ][i % 5],
                transform: [
                  {
                    rotate: `${Math.random() * 360}deg`,
                  },
                ],
              },
            ]}
          />
        ))}
      </View>

      {/* SCORE RING */}
      <View style={styles.ring}>
        <Text style={styles.score}>
          {score}
          <Text style={styles.total}>/{total}</Text>
        </Text>
      </View>

      {/* MESSAGE */}
      <Text style={styles.great}>
        Great Job! 🎉
      </Text>

      <Text style={styles.sub}>
        You have completed the assignment.
      </Text>

      {/* STATS */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabelGreen}>
            Score
          </Text>

          <Text style={styles.statValueGreen}>
            {score}/{total}
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>
            Accuracy
          </Text>

          <Text style={styles.statValue}>
            {accuracy}
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabelPurple}>
            Time Taken
          </Text>

          <Text style={styles.statValue}>
            07:30
          </Text>
        </View>
      </View>

      {/* BUTTONS */}
      <TouchableOpacity style={styles.solutionBtn}>
        <Text style={styles.solutionText}>
          View Solutions
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.downloadBtn}
        onPress={() =>
          router.push("/assignment/notes")
        }
      >
        <Ionicons
          name="download-outline"
          size={22}
          color="#fff"
        />

        <Text style={styles.downloadText}>
          Download Notes
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingTop: 55,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.dark,
  },

  confettiContainer: {
    position: "absolute",
    width: "100%",
    height: 240,
    top: 120,
    alignSelf: "center",
  },

  confetti: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 2,
  },

  ring: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 8,
    borderColor: COLORS.success,
    alignSelf: "center",
    marginTop: 45,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },

  score: {
    fontSize: 58,
    fontWeight: "700",
    color: COLORS.dark,
  },

  total: {
    fontSize: 28,
    color: COLORS.muted,
    fontWeight: "500",
  },

  great: {
    marginTop: 34,
    fontSize: 34,
    fontWeight: "700",
    color: COLORS.dark,
    textAlign: "center",
  },

  sub: {
    marginTop: 12,
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 18,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 42,
  },

  statCard: {
    width: "31%",
    borderWidth: 1,
    borderColor: "#ECECEC",
    borderRadius: 20,
    paddingVertical: 22,
    alignItems: "center",
    backgroundColor: "#fff",
  },

  statLabel: {
    fontSize: 15,
    color: COLORS.dark,
    marginBottom: 10,
    fontWeight: "600",
  },

  statLabelGreen: {
    fontSize: 15,
    color: COLORS.success,
    marginBottom: 10,
    fontWeight: "600",
  },

  statLabelPurple: {
    fontSize: 15,
    color: COLORS.primary,
    marginBottom: 10,
    fontWeight: "600",
  },

  statValue: {
    fontSize: 32,
    fontWeight: "700",
    color: COLORS.dark,
  },

  statValueGreen: {
    fontSize: 32,
    fontWeight: "700",
    color: COLORS.success,
  },

  solutionBtn: {
    marginTop: 40,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    height: 60,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },

  solutionText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: "700",
  },

  downloadBtn: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    height: 60,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  downloadText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});