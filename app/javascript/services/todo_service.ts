import {
    fetchTodos,
    createTodo,
    toggleTodo,
    deleteTodo
} from "../api/todo_api"

export async function loadTodos() {
    return fetchTodos()
}

export async function addTodo(title: string) {
    return createTodo(title)
}

export async function updateTodo(todo: any) {
    return toggleTodo(todo)
}

export async function removeTodo(id: number) {
    return deleteTodo(id)
}
