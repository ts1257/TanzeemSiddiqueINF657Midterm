import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  useWindowDimensions,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TaskCard from "../components/TaskCard";

// HomeScreen displays the task list and summary information
export default function HomeScreen({
  navigation,
  tasks,
  onCompleteTask,
  onDeleteTask,
}) {
  const { width } = useWindowDimensions();

  // Count completed tasks for the dashboard
  const completedCount = tasks.filter((task) => task.completed).length;
  const isLargeScreen = width >= 768;

  // Navigate to the task details screen
  const handleTaskPress = (task) => {
    console.log("Navigating to task details:", task.title);
    navigation.navigate("Task Details", {
      task,
    });
  };

  // Navigate to the add task screen
  const handleGoToAddTask = () => {
    console.log("Navigating to Add Task screen");
    navigation.navigate("Add Task");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View
        style={[
          styles.contentWrapper,
          { maxWidth: isLargeScreen ? 900 : "100%", alignSelf: "center" },
        ]}
      >
        {/* Top section with title, subtitle, add button, and stats */}
        <View style={styles.heroSection}>
          <Text
            style={[styles.heroTitle, { fontSize: isLargeScreen ? 36 : 30 }]}
          >
            Task Manager
          </Text>
          <Text
            style={[styles.heroSubtitle, { fontSize: isLargeScreen ? 16 : 15 }]}
          >
            Stay organized and finish your work
          </Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={handleGoToAddTask}
          >
            <Text style={styles.addButtonText}>Add New Task</Text>
          </TouchableOpacity>

          {/* Summary cards */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{tasks.length}</Text>
              <Text style={styles.statLabel}>Total Tasks</Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{completedCount}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
          </View>
        </View>

        {/* FlatList renders all tasks */}
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onPress={() => handleTaskPress(item)}
              onComplete={() => onCompleteTask(item.id)}
              onDelete={() => onDeleteTask(item.id)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
}

// Styles for HomeScreen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  contentWrapper: {
    width: "100%",
    flex: 1,
  },
  heroSection: {
    marginBottom: 18,
  },
  heroTitle: {
    fontWeight: "800",
    color: "#0F172A",
  },
  heroSubtitle: {
    color: "#64748B",
    marginTop: 4,
    marginBottom: 18,
  },
  addButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 18,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 16,
    boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "800",
    color: "#6366F1",
  },
  statLabel: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 24,
  },
});
