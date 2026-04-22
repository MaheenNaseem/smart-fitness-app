import React, { createContext, useContext, useState } from "react";

const ExerciseContext = createContext();

export function ExerciseProvider({ children }) {
  const [exercises, setExercises] = useState([
    {
      id: 1,
      title: "Pushups",
      description:
        "A fundamental bodyweight movement where you lower and raise your body using your arms. It primarily strengthens the chest, shoulders, and triceps",
      image:
        "https://cdn.webshopapp.com/shops/281654/files/412876494/image.jpg",
      completed: false,
    },
  ]);

  const addExercise = (title, description, image) => {
    setExercises((prev) => [
      ...prev,
      { id: Date.now(), title, description, image, completed: false },
    ]);
  };

  const toggleCompleted = (id) => {
    // takes id as input
    setExercises((prev) =>
      prev.map(
        (ex) => (ex.id === id ? { ...ex, completed: !ex.completed } : ex), // spreads the ex(exercise), if its completed then flip the value (false to true) or else let it remain same
      ),
    );
  };

  return (
    <ExerciseContext.Provider
      value={{ exercises, addExercise, toggleCompleted }}
    >
      {children}
    </ExerciseContext.Provider>
  );
}

export function useExercises() {
  return useContext(ExerciseContext);
}
