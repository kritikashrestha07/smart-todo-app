import { Link } from "react-router-dom";
import { useContext } from "react";
import { TodoContext } from "../context/TodoContext.jsx";

function TodoItem({ task }) {
  const { dispatch } = useContext(TodoContext);

  const priorityColors = {
    High: "border-red-500",
    Medium: "border-yellow-500",
    Low: "border-green-500",
  };

  return (
    <div
      className={`border-l-4 ${
        priorityColors[task.priority]
      } bg-white dark:bg-gray-700 p-4 rounded shadow flex justify-between items-center`}
    >
      <div>
        <h3
          className={`text-lg font-semibold ${
            task.completed ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </h3>
        <p>{task.description}</p>
      </div>

      <div className="space-x-2">
        <button
          onClick={() => dispatch({ type: "TOGGLE", payload: task.id })}
          className="bg-green-500 text-white px-2 py-1 rounded"
        >
          ✓
        </button>

        <Link
          to={`/edit/${task.id}`}
          className="bg-yellow-500 text-white px-2 py-1 rounded"
        >
          Edit
        </Link>

        <button
          onClick={() => dispatch({ type: "DELETE", payload: task.id })}
          className="bg-red-500 text-white px-2 py-1 rounded"
        >
          X
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
