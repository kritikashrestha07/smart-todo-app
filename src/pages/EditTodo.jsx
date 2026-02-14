import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";

function EditTodo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, dispatch } = useContext(TodoContext);

  const task = tasks.find((t) => t.id === Number(id));

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState(task.priority);

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "UPDATE",
      payload: {
        ...task,
        title,
        description,
        priority,
      },
    });

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto space-y-4">
      <input
        value={title}
        className="w-full border p-2 rounded"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        value={description}
        className="w-full border p-2 rounded"
        onChange={(e) => setDescription(e.target.value)}
      />

      <select
        value={priority}
        className="w-full border p-2 rounded"
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button className="w-full bg-green-600 text-white p-2 rounded">
        Update Task
      </button>
    </form>
  );
}

export default EditTodo;
