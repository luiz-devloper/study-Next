
"use server"

import { getTasks, TaskModel } from "../(http)/task";
import { TaskAction } from "./taskAction";
import { Clickable } from "./clickable";

export async function TaskList() {
    const result = await getTasks();

    if (!result.isSuccess) {
        return <p className="text-red-600">Não foi possível carregar as tasks.</p>;
    }

    const tasks: TaskModel[] = result.value || []; // ajuste para o nome que o seu Result usa (value, getValue(), data...)

    if (tasks.length === 0) return <p>Nenhuma task ainda.</p>;

    return (
        <ul>
            {tasks.map((task) => (
                <li key={task.id} className="flex">

                    <Clickable href={"/tasks/" + task.id}>
                        <pre className="w-[80%] bg-zinc-900 text-green-400 text-sm p-3 rounded m-2">
                            {JSON.stringify(task, null, 2)}
                        </pre>
                    </Clickable>

                    <TaskAction task={task} />
                </li>
            ))}
        </ul>
    );
}


