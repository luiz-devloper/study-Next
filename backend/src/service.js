import { randomUUID } from "crypto";


export class TaskService {
    #data = new Set([]);

    postTask(task) {
        task["id"] = randomUUID(); 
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

    delete(id) {
        const task = this.findById(id)
        if (!task) return null
        this.#data.delete(task)

        return this.getTasks();
    }   
}