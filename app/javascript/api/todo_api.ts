export async function fetchTodos() {
    return fetch("/api/todos").then(r => r.json())
}

export async function createTodo(title: string) {
    return fetch("/api/todos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            todo: {
                title,
                completed: false
            }
        })
    }).then(r => r.json())
}

export async function toggleTodo(todo: { id: number; completed: boolean }) {
    return fetch(`/api/todos/${todo.id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            todo: {
                completed: !todo.completed
            }
        })
    }).then(r => r.json())
}

export async function deleteTodo(id: number) {
    return fetch(`/api/todos/${id}`, {
        method: "DELETE"
    })
}
