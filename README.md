# 🏋️ Smart Fitness App

A simple mobile fitness tracking application built using **React Native (Expo)**.  
This app helps users view a list of exercises and see basic details by selecting them.

---

## 📱 Features

- 📋 Display list of daily exercises
- 👆 Tap on an exercise to view details
- 🧠 Dynamic state handling using React Hooks
- 🎨 Clean and simple UI design
- ⚡ Built using Expo for fast development

---

## 🛠️ Tech Stack

- React Native
- Expo
- JavaScript (ES6)
- React Hooks (useState)

---

## 📂 Project Structure

```

SmartFitnessApp/
│
├── app/
│   │
│   ├── (tabs)/
│   │   ├── _layout.jsx        # Tab navigation layout
│   │   ├── index.jsx          # Home screen (quotes + exercises)
│   │   └── add_exercise.jsx   # Add exercise screen
│   │
│   ├── _layout.jsx            # Root stack layout (Expo Router)
│   └── style.jsx              # Global styles
│
│
├── components/
│   └── detail_modal.jsx       # Exercise detail modal
│
│
└── context/
    └── exercise.js           # Context API (state management)


 

```

---

## 🚀 How to Run the Project

1. Clone the repository

```bash
git clone https://github.com/your-username/smart-fitness-app.git
```

2. Install dependencies

```bash
npm install
```

3. Start the Expo app

```bash
npx expo start
```

## 👨‍🎓 Author

Developed as a university assignment project for Mobile App Development (MAD).
