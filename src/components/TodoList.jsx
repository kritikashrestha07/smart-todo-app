import { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList({ tasks }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredTasks = tasks
    .filter((task) =>
      filter === "All"
        ? true
        : filter === "Completed"
        ? task.completed
        : !task.completed
    )
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <input
          type="text"
          placeholder="Search..."
          className="border p-2 rounded w-1/2"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>
      </div>

      {filteredTasks.map((task) => (
        <TodoItem key={task.id} task={task} />
      ))}
    </div>
  );
}

export default TodoList;
