
import "server-only";
import { Result } from "../(utils)/result";

export type TaskModel = {
    title: string;
    description: string;
    id: string;
    timestamp: number;
    done: boolean;
}


export async function createTask(task: Partial<TaskModel>): Promise<Result<TaskModel, string>> {
    const data = await fetch("http://localhost:3000/task", {
        method: "POST",
        body: JSON.stringify({ task }),
        headers: { "content-type": "application/json" },
    });

    if (data.ok) {
        const result: TaskModel = await data.json();
        return Result.ok(result);
    }
    return Result.fail("não foi possivel criar task");
}


export async function getTasks() {
    const data = await fetch("http://localhost:3000/task", {
        method: "GET",
        headers: { "content-type": "application/json" },
    });

    if (data.ok) {
        const result: TaskModel[] = await data.json();
        return Result.ok(result);
    }
    return Result.fail("não foi possivel pegar task");
}

export async function getOne(taskId: string) {
    const data = await fetch("http://localhost:3000/task/"+taskId, {
        method: "GET",
        headers: { "content-type": "application/json" },
    });

    if (data.ok) {
        const result: TaskModel = await data.json();
        return Result.ok(result);
    }
    return Result.fail("não foi possivel pegar task");
}