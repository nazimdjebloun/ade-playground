let next = 1;

export function addTodo(todos, text) {
  const trimmed = text.trim();
  if (!trimmed) return todos;
  return [...todos, { id: next++, text: trimmed, done: false }];
}

export function toggleTodo(todos, id) {
  console.log('toggle', id);
  return todos.map((todo) => (todo.id == id ? { ...todo, done: !todo.done } : todo));
}

// TODO: let a todo be edited after it is added

