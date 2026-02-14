import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TodoContext } from "../context/TodoContext";

function AddTodo() {
  const { dispatch } = useContext(TodoContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        title,
        description,
        completed: false,
        priority,
      },
    });

    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 max-w-md mx-auto space-y-4"
    >
      <input
        required
        placeholder="Title"
        className="w-full border p-2 rounded"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        className="w-full border p-2 rounded"
        onChange={(e) => setDescription(e.target.value)}
      />

      <select
        className="w-full border p-2 rounded"
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button className="w-full bg-blue-600 text-white p-2 rounded">
        Add Task
      </button>
    </form>
  );
}

export default AddTodo;
