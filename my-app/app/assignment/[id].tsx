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

export default function Detail() {
  const router = useRouter();

  const isCompleted = false;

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
          Mini Assignment
        </Text>

        <View style={{ width: 28 }} />
      </View>

      {/* BANNER */}
      <View style={styles.banner}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {isCompleted
              ? "Completed"
              : "Pending"}
          </Text>
        </View>

        <View style={styles.bannerContent}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>
              Data Structures in C++
            </Text>

            <Text style={styles.subtitle}>
              Arrays, Traversal
            </Text>
          </View>

          <View style={styles.monitor}>
            <Ionicons
              name="desktop-outline"
              size={80}
              color="#A78BFA"
            />
          </View>
        </View>
      </View>

      {/* STATS */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Ionicons
            name="calendar-outline"
            size={22}
            color={COLORS.primary}
          />

          <Text style={styles.statText}>
            10 Questions
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statItem}>
          <Ionicons
            name="document-text-outline"
            size={22}
            color={COLORS.primary}
          />

          <Text style={styles.statText}>
            10 Marks
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statItem}>
          <Ionicons
            name="time-outline"
            size={22}
            color={COLORS.primary}
          />

          <Text style={styles.statText}>
            10 min
          </Text>
        </View>
      </View>

      {/* ABOUT */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          About
        </Text>

        <View style={styles.aboutRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.aboutText}>
              MCQ based mini assignment to
              help you revise the key concepts
              from today's live session.
            </Text>
          </View>

          <View style={styles.aboutDivider} />

          <View style={{ flex: 1 }}>
            <View style={styles.dateRow}>
              <Ionicons
                name="calendar-outline"
                size={18}
                color={COLORS.primary}
              />

              <Text style={styles.dateText}>
                20 May 2024
              </Text>
            </View>

            <Text style={styles.releaseText}>
              Released at 6:00 PM
            </Text>
          </View>
        </View>
      </View>

      {/* WHAT YOU GET */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          What you get?
        </Text>

        <View style={styles.featureRow}>
          <View style={styles.featureIcon}>
            <Ionicons
              name="checkmark"
              size={22}
              color={COLORS.primary}
            />
          </View>

          <View>
            <Text style={styles.featureTitle}>
              MCQ Questions (10)
            </Text>

            <Text style={styles.featureSub}>
              Test your understanding
            </Text>
          </View>
        </View>

        <View style={styles.featureRow}>
          <View style={styles.featureIcon}>
            <Ionicons
              name="document-text-outline"
              size={22}
              color={COLORS.primary}
            />
          </View>

          <View>
            <Text style={styles.featureTitle}>
              Notes (PDF)
            </Text>

            <Text style={styles.featureSub}>
              Download session notes
            </Text>
          </View>
        </View>
      </View>

      {/* BUTTONS */}
      <TouchableOpacity
        style={styles.startBtn}
        onPress={() =>
          router.push("/assignment/quiz")
        }
      >
        <Text style={styles.startText}>
          Start Assignment
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.notesBtn,
          !isCompleted && styles.notesDisabled,
        ]}
        disabled={!isCompleted}
        onPress={() =>
          router.push("/assignment/notes")
        }
      >
        <Ionicons
          name="download-outline"
          size={22}
          color={
            isCompleted
              ? COLORS.primary
              : "#9CA3AF"
          }
        />

        <Text
          style={[
            styles.notesText,
            !isCompleted && {
              color: "#9CA3AF",
            },
          ]}
        >
          Download Notes
        </Text>
      </TouchableOpacity>

      {/* SCORE BOX */}
      <View style={styles.scoreBox}>
        <Text style={styles.scoreTitle}>
          Score after completion
        </Text>

        <Text style={styles.scoreSub}>
          You'll be able to see your score and
          solutions once you submit.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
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

  banner: {
    backgroundColor: COLORS.deepPurple,
    borderRadius: 26,
    padding: 24,
    marginTop: 28,
  },

  badge: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 30,
    alignSelf: "flex-start",
  },

  badgeText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },

  bannerContent: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "700",
    lineHeight: 40,
  },

  subtitle: {
    color: "#E9DFFF",
    fontSize: 18,
    marginTop: 10,
    fontWeight: "500",
  },

  monitor: {
    marginLeft: 12,
  },

  statsCard: {
    backgroundColor: "#fff",
    marginTop: -18,
    borderRadius: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 24,
    paddingHorizontal: 16,
    elevation: 2,
  },

  statItem: {
    flex: 1,
    alignItems: "center",
  },

  statText: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.dark,
  },

  divider: {
    width: 1,
    backgroundColor: "#ECECEC",
  },

  section: {
    marginTop: 34,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.dark,
    marginBottom: 24,
  },

  aboutRow: {
    flexDirection: "row",
  },

  aboutText: {
    fontSize: 18,
    lineHeight: 32,
    color: COLORS.muted,
    fontWeight: "500",
  },

  aboutDivider: {
    width: 1,
    backgroundColor: "#ECECEC",
    marginHorizontal: 18,
  },

  dateRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  dateText: {
    marginLeft: 8,
    fontSize: 18,
    color: COLORS.dark,
    fontWeight: "700",
  },

  releaseText: {
    marginTop: 14,
    color: COLORS.muted,
    fontSize: 15,
  },

  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
  },

  featureIcon: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#F4F0FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },

  featureTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.dark,
  },

  featureSub: {
    marginTop: 6,
    color: COLORS.muted,
    fontSize: 15,
  },

  startBtn: {
    backgroundColor: COLORS.primary,
    height: 62,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },

  startText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  notesBtn: {
    height: 62,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    marginTop: 18,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
  },

  notesDisabled: {
    borderColor: "#D1D5DB",
    backgroundColor: "#FAFAFA",
  },

  notesText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: "700",
  },

  scoreBox: {
    marginTop: 28,
    backgroundColor: "#F7F7FB",
    borderRadius: 22,
    padding: 24,
  },

  scoreTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.dark,
  },

  scoreSub: {
    marginTop: 14,
    fontSize: 16,
    lineHeight: 28,
    color: COLORS.muted,
  },
});