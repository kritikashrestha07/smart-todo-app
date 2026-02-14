import { createContext, useReducer, useEffect } from "react";
import { saveToStorage, loadFromStorage } from "../utils/storage";

console.log(createContext);

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "UPDATE":
      return state.map((task) =>
        task.id === action.payload.id ? action.payload : task
      );

    case "DELETE":
      return state.filter((task) => task.id !== action.payload);

    case "TOGGLE":
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );

    case "SET":
      return action.payload;

    default:
      return state;
  }
};

export const TodoProvider = ({ children }) => {
  const [tasks, dispatch] = useReducer(reducer, [], loadFromStorage);

  useEffect(() => {
    saveToStorage(tasks);
  }, [tasks]);

  return (
    <TodoContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};
