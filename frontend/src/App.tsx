import { useEffect, useState } from "react";
import { createTodo, getTodos } from "././api/todoApi";
import type { Todo } from "././types/Todo";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    void getTodos().then(setTodos);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    const createdTodo = await createTodo(title);

    setTodos((currentTodos) => [
      ...currentTodos,
      createdTodo,
    ]);

    setTitle("");
  };

  return (
    <div>
      <h1>TODO App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="TODOを入力"
        />

        <button type="submit">
          登録
        </button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
