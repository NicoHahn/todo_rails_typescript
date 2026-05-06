import { Todo } from "./todo_types"

export function renderTodos(todos: Todo[]): string {
    return todos.map(todo => `
    <div style="margin-bottom: 10px;">
      <span style="text-decoration: ${todo.completed ? "line-through" : "none"}">
        ${todo.title}
      </span>

      <button data-toggle-id="${todo.id}">Toggle</button>
      <button data-delete-id="${todo.id}">Delete</button>
    </div>
  `).join("")
}
