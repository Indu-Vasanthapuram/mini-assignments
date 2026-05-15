import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { COLORS } from "../src/constants/colors";

const questions = [
  {
    question: "Which of the following is used to access elements in an array?",
    options: ["Index", "Key", "Pointer", "Value"],
    answer: "Index",
  },
  {
    question: "Which data structure follows FIFO?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue",
  },
  {
    question: "Which operator is used for pointers in C++?",
    options: ["*", "&", "->", "%"],
    answer: "->",
  },
  {
    question: "Which complexity is best?",
    options: ["O(n²)", "O(log n)", "O(n)", "O(2ⁿ)"],
    answer: "O(log n)",
  },
  {
    question: "Which keyword creates object?",
    options: ["new", "make", "create", "class"],
    answer: "new",
  },
  {
    question: "Which DS uses LIFO?",
    options: ["Queue", "Stack", "Array", "Tree"],
    answer: "Stack",
  },
  {
    question: "Which loop runs at least once?",
    options: ["for", "while", "do-while", "foreach"],
    answer: "do-while",
  },
  {
    question: "Which is linear DS?",
    options: ["Tree", "Graph", "Array", "Heap"],
    answer: "Array",
  },
  {
    question: "Which function inserts element in vector?",
    options: ["push()", "insert()", "push_back()", "append()"],
    answer: "push_back()",
  },
  {
    question: "Which is non-linear DS?",
    options: ["Array", "Stack", "Tree", "Queue"],
    answer: "Tree",
  },
];

export default function Quiz() {
  const router = useRouter();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, string>
  >({});

  const [time, setTime] = useState(600);

  useEffect(() => {
    if (time <= 0) {
      router.push("/assignment/result");
      return;
    }

    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time]);

  const question = questions[currentQuestion];

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      router.push("/assignment/result");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const minutes = Math.floor(time / 60)
    .toString()
    .padStart(2, "0");

  const seconds = (time % 60)
    .toString()
    .padStart(2, "0");

  return (
    <ScrollView
  style={styles.container}
  contentContainerStyle={{ paddingBottom: 40 }}
  showsVerticalScrollIndicator={false}
>
      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={26} color={COLORS.dark} />

        <Text style={styles.headerTitle}>
          Data Structures in C++
        </Text>

        <View style={styles.timer}>
          <Ionicons
            name="time-outline"
            size={18}
            color={COLORS.primary}
          />
          <Text style={styles.timerText}>
            {minutes}:{seconds}
          </Text>
        </View>
      </View>

      {/* PROGRESS */}
      <Text style={styles.progressText}>
        Question {currentQuestion + 1} of 10
      </Text>

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress}%` },
          ]}
        />
      </View>

      {/* QUESTION */}
      <Text style={styles.question}>
        {question.question}
      </Text>

      {/* OPTIONS */}
      {question.options.map((option, index) => {
        const selected =
          selectedAnswers[currentQuestion] === option;

        return (
          <TouchableOpacity
            key={index}
            style={[
              styles.optionCard,
              selected && styles.selectedCard,
            ]}
            onPress={() =>
              setSelectedAnswers({
                ...selectedAnswers,
                [currentQuestion]: option,
              })
            }
          >
            <View
              style={[
                styles.optionCircle,
                selected && styles.selectedCircle,
              ]}
            >
              <Text
                style={[
                  styles.optionLetter,
                  selected && styles.selectedLetter,
                ]}
              >
                {String.fromCharCode(65 + index)}
              </Text>
            </View>

            <Text style={styles.optionText}>
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}

      {/* BUTTONS */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.previousBtn}
          onPress={handlePrevious}
        >
          <Text style={styles.previousText}>
            Previous
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={handleNext}
        >
          <Text style={styles.nextText}>
            {currentQuestion === 9
              ? "Submit"
              : "Next"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
  },

  header: {
    marginTop: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.dark,
  },

  timer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D9CCFF",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 6,
  },

  timerText: {
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 16,
  },

  progressText: {
    marginTop: 40,
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: "600",
  },

  progressBar: {
    height: 6,
    backgroundColor: "#ECECEC",
    borderRadius: 20,
    marginTop: 12,
  },

  progressFill: {
    height: 6,
    backgroundColor: COLORS.primary,
    borderRadius: 20,
  },

  question: {
  marginTop: 22,
  fontSize: 20,
  lineHeight: 22,
  fontWeight: "700",
  color: COLORS.dark,
},

  optionCard: {
    marginTop: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  selectedCard: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: "#F7F4FF",
  },

  optionCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#F1EDFF",
    alignItems: "center",
    justifyContent: "center",
  },

  selectedCircle: {
    backgroundColor: COLORS.primary,
  },

  optionLetter: {
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 18,
  },

  selectedLetter: {
    color: "#fff",
  },

  optionText: {
    marginLeft: 16,
    fontSize: 18,
    color: COLORS.dark,
    fontWeight: "600",
  },

  buttonRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 20,
  marginBottom: 18,
},

  previousBtn: {
    width: "47%",
    height: 58,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  nextBtn: {
    width: "47%",
    height: 58,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  previousText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: "700",
  },

  nextText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});