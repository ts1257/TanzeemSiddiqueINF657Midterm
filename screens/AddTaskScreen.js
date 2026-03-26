import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DropDownPicker from "react-native-dropdown-picker";
import DateTimePicker from "@react-native-community/datetimepicker";

// AddTaskScreen allows users to create a new task
export default function AddTaskScreen({ navigation, onAddTask }) {
  // State for input fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Dropdown state for category selection
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [category, setCategory] = useState(null);
  const [categories, setCategories] = useState([
    { label: "Home", value: "Home" },
    { label: "Work", value: "Work" },
    { label: "Study", value: "Study" },
    { label: "Personal", value: "Personal" },
  ]);

  // Date and time picker state
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  // Format date into readable string
  const formatDateTime = (selectedDate) => {
    return selectedDate.toLocaleString();
  };

  // Handle date/time change
  const handleDateChange = (event, selectedDate) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }

    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  // Handle form submission
  const handleSubmit = () => {
    console.log("Add Task button pressed");

    // Validation check
    if (!title.trim() || !description.trim() || !category) {
      console.log("Missing required fields");
      return;
    }

    // Create new task object
    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      details: description.trim(),
      category,
      dateTime: formatDateTime(date),
      image: require("../assets/homework.jpg"),
      completed: false,
    };

    console.log("New task created:", newTask);

    // Send task back to App.js
    if (onAddTask) {
      onAddTask(newTask);
    }

    // Navigate back to Home screen
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Add New Task</Text>

        {/* Title Input */}
        <Text style={styles.label}>Task Title</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter task title"
          value={title}
          onChangeText={setTitle}
        />

        {/* Description Input */}
        <Text style={styles.label}>Task Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter task description"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        {/* Category Dropdown */}
        <Text style={styles.label}>Category</Text>
        <View style={styles.dropdownWrapper}>
          <DropDownPicker
            open={categoryOpen}
            value={category}
            items={categories}
            setOpen={setCategoryOpen}
            setValue={setCategory}
            setItems={setCategories}
            placeholder="Select a category"
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropdownContainer}
            zIndex={3000}
            zIndexInverse={1000}
            listMode="MODAL"
          />
        </View>

        {/* Date & Time Picker */}
        <Text style={styles.label}>Date & Time</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowPicker(true)}
        >
          <Text style={styles.dateButtonText}>{formatDateTime(date)}</Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={date}
            mode="datetime"
            display="default"
            onChange={handleDateChange}
          />
        )}

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Add Task</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Styles for the screen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#0F172A",
    marginBottom: 8,
  },
  textArea: {
    minHeight: 110,
    textAlignVertical: "top",
  },
  dropdownWrapper: {
    marginBottom: 8,
    zIndex: 3000,
  },
  dropdown: {
    borderColor: "#CBD5E1",
    borderRadius: 14,
    minHeight: 50,
  },
  dropdownContainer: {
    borderColor: "#CBD5E1",
    borderRadius: 14,
  },
  dateButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginTop: 2,
  },
  dateButtonText: {
    fontSize: 15,
    color: "#0F172A",
  },
  submitButton: {
    marginTop: 24,
    backgroundColor: "#4F46E5",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
