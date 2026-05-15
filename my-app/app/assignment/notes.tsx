import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../src/constants/colors";

export default function Notes() {
  const topics = [
    "What is an Array?",
    "Types of Arrays",
    "Array Representation in Memory",
    "Traversal Techniques",
    "Example Problems",
    "Time & Space Complexity",
  ];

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
          Session Notes
        </Text>

        <Ionicons
          name="download-outline"
          size={26}
          color={COLORS.primary}
        />
      </View>

      {/* NOTES CARD */}
      <View style={styles.noteHeader}>
        <View style={styles.iconBox}>
          <Ionicons
            name="document-text"
            size={42}
            color="#fff"
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.title}>
            Data Structures in C++
          </Text>

          <Text style={styles.subtitle}>
            Arrays, Traversal
          </Text>

          <Text style={styles.meta}>
            20 May 2024 • Downloaded 1.2K times
          </Text>
        </View>
      </View>

      {/* TOPICS */}
      <Text style={styles.sectionTitle}>
        Topics Covered
      </Text>

      {topics.map((item, index) => (
        <View key={index} style={styles.topicRow}>
          <View style={styles.bullet} />

          <Text style={styles.topicText}>
            {item}
          </Text>
        </View>
      ))}

      {/* TIP CARD */}
      <View style={styles.tipCard}>
        <Ionicons
          name="star-outline"
          size={24}
          color={COLORS.primary}
        />

        <Text style={styles.tipText}>
          Good notes + Practice ={" "}
          <Text style={styles.tipBold}>
            Better Understanding
          </Text>
        </Text>
      </View>

      {/* SHARE BUTTON */}
      <TouchableOpacity style={styles.shareBtn}>
        <Ionicons
          name="share-social-outline"
          size={24}
          color={COLORS.primary}
        />

        <Text style={styles.shareText}>
          Share Notes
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

  noteHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 42,
  },

  iconBox: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 18,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.dark,
  },

  subtitle: {
    fontSize: 18,
    color: COLORS.muted,
    marginTop: 6,
    fontWeight: "500",
  },

  meta: {
    marginTop: 14,
    fontSize: 14,
    color: COLORS.muted,
    fontWeight: "500",
  },

  sectionTitle: {
    marginTop: 42,
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.dark,
  },

  topicRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
  },

  bullet: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
    marginRight: 16,
  },

  topicText: {
    fontSize: 20,
    color: COLORS.dark,
    fontWeight: "500",
  },

  tipCard: {
    marginTop: 38,
    backgroundColor: "#F7F5FF",
    borderRadius: 18,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  tipText: {
    marginLeft: 14,
    fontSize: 18,
    color: COLORS.primary,
    flex: 1,
    fontWeight: "500",
  },

  tipBold: {
    fontWeight: "700",
    color: COLORS.dark,
  },

  shareBtn: {
    marginTop: 28,
    borderWidth: 1.5,
    borderColor: "#D9CCFF",
    borderRadius: 18,
    height: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  shareText: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: "700",
  },
});