# TanzeemSiddiqueINF657Midterm

INF657 Midterm Project - React Native Task Manager App

## Overview

This project is a fully functional Task Manager mobile application built using React Native.  
It demonstrates core concepts such as components, props, state management, navigation, and styling.

---

## Features

### Task List

- Displays tasks using FlatList
- Shows:
  - Title
  - Description
  - Category
  - Image
- Responsive layout for different screen sizes

### Task Details Screen

- Navigate to detailed view when a task is selected
- Displays:
  - Title
  - Description
  - Category
  - Date & Time
  - Image
- Allows marking task as completed

### Add New Task

- Add tasks using:
  - TextInput (title & description)
  - DropDownPicker (category)
  - DateTimePicker (date & time)
- New task is added dynamically to the list

### Task Completion

- Tasks can be marked as completed
- UI updates immediately

### Task Deletion

- Swipe-to-delete using Swipeable from gesture handler
- Task is removed instantly from the list

### Styling

- Styled using StyleSheet.create()
- Uses Flexbox layout
- Includes:
  - Cards
  - Shadows / elevation
  - Padding & spacing
  - Clean typography

### Debugging

- Console logs used to trace actions
- Fast Refresh used during development

---

## Technologies Used

- React Native
- React Navigation
- react-native-gesture-handler
- react-native-dropdown-picker
- @react-native-community/datetimepicker

---

## Project Structure

```
TanzeemSiddiqueINF657Midterm/
│
├── App.js
├── app.json
├── index.js
├── package.json
├── README.md
│
├── assets/
│
├── components/
│   ├── Button.js
│   ├── Header.js
│   ├── Profile.js
│   └── TaskCard.js
│
├── data/
│   └── tasks.js
│
└── screens/
    ├── AddTaskScreen.js
    ├── HomeScreen.js
    ├── ProfileScreen.js
    └── TaskDetailsScreen.js
```

---

## How to Run the Project

1. **Install dependencies:**

   ```
   npm install
   ```

2. **Start the development server:**

   ```
   npx expo start
   ```

3. **Run on:**
   - Android Emulator
   - iOS Simulator
   - Physical device (Expo Go)

---

## Author

Tanzeem Siddique  
INF657 Mobile Web Development II
