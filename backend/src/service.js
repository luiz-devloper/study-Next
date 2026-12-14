import { randomUUIDv7 } from "crypto";


export class TaskService {
    #data = new Set([]);

    postTask(task) {
        task["id"] = randomUUIDv7(); 
        this.#data.add(task)
    }

    getTasks() {
        return [...this.#data]
    }

    findById(id) {
        for (const task of this.#data) {
            if (task.id === id) return task
        }
        return null
    }

    update(id, data) {
        const task = this.findById(id)
        if (!task) return null

        // não deixa trocar o id
        const { id: _, ...rest } = data
        Object.assign(task, rest) // altera o mesmo objeto que está no Set
        return task
    }
}