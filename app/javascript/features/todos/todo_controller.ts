import {
    loadTodos,
    addTodo,
    updateTodo,
    removeTodo
} from "../../services/todo_service"


import { Todo } from "./todo_types"
import { renderTodos } from "./todo_view"

let todos: Todo[] = []

let container: HTMLElement
let input: HTMLInputElement
let button: HTMLButtonElement

export async function initTodos(el: HTMLElement) {
    container = el

    input = document.querySelector("#todo-input") as HTMLInputElement
    button = document.querySelector("#create-todo-button") as HTMLButtonElement

    todos = await loadTodos()

    render()

    bindEvents()
}

function render() {
    container.innerHTML = renderTodos(todos)
    bindItemEvents()
}

function bindEvents() {
    button.addEventListener("click", async () => {
        const title = input.value.trim()
        if (!title) return

        const todo = await addTodo(title)

        todos.unshift(todo)
        input.value = ""

        render()
    })
}

function bindItemEvents() {
    document.querySelectorAll("[data-toggle-id]")
        .forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = Number((btn as HTMLElement).dataset.toggleId)

                const todo = todos.find(t => t.id === id)
                if (!todo) return

                const updated = await updateTodo(todo)

                todos = todos.map(t => t.id === id ? updated : t)

                render()
            })
        })

    document.querySelectorAll("[data-delete-id]")
        .forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = Number((btn as HTMLElement).dataset.deleteId)

                await removeTodo(id)

                todos = todos.filter(t => t.id !== id)

                render()
            })
        })
}
