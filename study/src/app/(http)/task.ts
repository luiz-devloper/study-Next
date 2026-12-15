
"use server"
import { updateTag } from "next/dist/server/web/spec-extension/revalidate";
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
        updateTag("task-list");
        return Result.ok(result);
    }
    return Result.fail("não foi possivel criar task");
}


export async function getTasks() {
    const data = await fetch("http://localhost:3000/task", {
        method: "GET",
        cache:"force-cache",
        next:{ tags:["task-list"]},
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


export async function updateTask(task: TaskModel): Promise<Result<TaskModel, string>> {
    const data = await fetch("http://localhost:3000/task", {
        method: "PUT",
        body: JSON.stringify({ task }),
        headers: { "content-type": "application/json" },
    });

    if (data.ok) {
        const result: TaskModel = await data.json();
        updateTag("task-list");
        return Result.ok(result);
    }
    return Result.fail("não foi possivel atualizar a task");
}


export async function deleteTask(task: TaskModel): Promise<Result<TaskModel, string>> {
    console.log("deleteTask", task)
    const data = await fetch("http://localhost:3000/task", {
        method: "DELETE",
        body: JSON.stringify({ id: task.id }),
        headers: { "content-type": "application/json" },
    });

    if (data.ok) {
        const result: TaskModel = await data.json();
        updateTag("task-list");
        return Result.ok(result);
    }
    return Result.fail("não foi possivel atualizar a task");
}
