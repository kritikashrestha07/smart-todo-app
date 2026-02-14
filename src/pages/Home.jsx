import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoList from "../components/TodoList";

function Home() {
  const { tasks } = useContext(TodoContext);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <TodoList tasks={tasks} />
    </div>
  );
}

export default Home;
