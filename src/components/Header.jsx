import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    dark
      ? document.documentElement.classList.add("dark")
      : document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <header className="bg-blue-600 dark:bg-gray-800 p-4 text-white flex justify-between">
      <h1 className="text-xl font-bold">✨ Smart To-Do</h1>

      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/add">Add Task</Link>
        <button
          onClick={() => setDark(!dark)}
          className="bg-white text-black px-2 py-1 rounded"
        >
          {dark ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}

export default Header;
