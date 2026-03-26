import "react-native-gesture-handler";
import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  Pressable,
  Image,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Import screens
import HomeScreen from "./screens/HomeScreen";
import ProfileScreen from "./screens/ProfileScreen";
import TaskDetailsScreen from "./screens/TaskDetailsScreen";
import AddTaskScreen from "./screens/AddTaskScreen";

// Initial task data
import tasksData from "./data/tasks";

const Stack = createNativeStackNavigator();

// Header avatar component (top right profile image)
function HeaderAvatar({ navigation }) {
  const { width } = useWindowDimensions();

  const isSmallScreen = width < 400;
  const isLargeScreen = width >= 768;

  const avatarSize = isLargeScreen ? 42 : isSmallScreen ? 30 : 34;

  return (
    <Pressable
      onPress={() => navigation.navigate("Profile")}
      style={styles.avatarButton}
    >
      <Image
        source={require("./assets/profile.jpg")}
        style={{
          width: avatarSize,
          height: avatarSize,
          borderRadius: avatarSize / 2,
          borderWidth: 2,
          borderColor: "rgba(255,255,255,0.9)",
        }}
        resizeMode="cover"
      />
    </Pressable>
  );
}

// Main App component
export default function App() {
  // Global task state (shared across all screens)
  const [tasks, setTasks] = useState(tasksData);

  // Mark a task as completed
  const handleComplete = (id) => {
    console.log("Complete button pressed for task id:", id);

    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: true } : task,
    );

    setTasks(updatedTasks);
    console.log("Updated task list:", updatedTasks);
  };

  // Add a new task
  const handleAddTask = (newTask) => {
    console.log("Adding new task:", newTask);
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  // Delete a task
  const handleDeleteTask = (id) => {
    console.log("Deleting task with id:", id);
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  return (
    // Required wrapper for gesture handling (Swipeable)
    <GestureHandlerRootView style={styles.root}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Task Manager"
          screenOptions={({ navigation }) => ({
            headerStyle: {
              backgroundColor: "#6366F1",
            },
            headerTintColor: "#FFFFFF",
            headerTitleAlign: "left",
            headerShadowVisible: false,
            headerTitleStyle: {
              fontWeight: "700",
              fontSize: 20,
            },
            contentStyle: {
              backgroundColor: "#F8FAFC",
            },
            headerRight: () => <HeaderAvatar navigation={navigation} />,
          })}
        >
          {/* Home Screen (Task List) */}
          <Stack.Screen name="Task Manager" options={{ title: "Task Manager" }}>
            {(props) => (
              <HomeScreen
                {...props}
                tasks={tasks}
                onCompleteTask={handleComplete}
                onDeleteTask={handleDeleteTask}
              />
            )}
          </Stack.Screen>

          {/* Profile Screen */}
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{ title: "Profile" }}
          />

          {/* Task Details Screen */}
          <Stack.Screen name="Task Details" options={{ title: "Details" }}>
            {(props) => (
              <TaskDetailsScreen
                {...props}
                tasks={tasks}
                onCompleteTask={handleComplete}
              />
            )}
          </Stack.Screen>

          {/* Add Task Screen */}
          <Stack.Screen name="Add Task" options={{ title: "Add Task" }}>
            {(props) => <AddTaskScreen {...props} onAddTask={handleAddTask} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

// Styles
const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  avatarButton: {
    marginRight: 8,
  },
});
