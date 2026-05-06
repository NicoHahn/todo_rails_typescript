import "./controllers"
import { initTodos } from "./features/todos/todo_controller"

document.addEventListener("DOMContentLoaded", () => {
    const el = document.querySelector("#todos-container")

    if (el) initTodos(el as HTMLElement)
})
