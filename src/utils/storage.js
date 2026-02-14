export const saveToStorage = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

export const loadFromStorage = () => {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
};
