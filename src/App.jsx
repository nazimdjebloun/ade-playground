import { useState } from "react";
import { addTodo, toggleTodo } from "./todos.js";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  return (
    <main className="app">
      <h1>Todos</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setTodos(addTodo(todos, text));
          setText("");
        }}
      >
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="What needs doing?" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} onClick={() => setTodos(toggleTodo(todos, todo.id))} className={todo.done ? "done" : ""}>
            {todo.text}
          </li>
        ))}
      </ul>
    </main>
  );
}
