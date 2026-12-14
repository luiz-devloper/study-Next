import { getTasks, TaskModel } from "../(http)/task";



export async function TaskList() {
    const result = await getTasks();

    if (!result.isSuccess) {
        return <p className="text-red-600">Não foi possível carregar as tasks.</p>;
    }

    const tasks: TaskModel[] = result.getValue() || []; // ajuste para o nome que o seu Result usa (value, getValue(), data...)

    if (tasks.length === 0) return <p>Nenhuma task ainda.</p>;

    return (
        <ul>
            {tasks.map((task) => (
                <li key={task.id} className="flex">
                    <pre className="w-[80%] bg-zinc-900 text-green-400 text-sm p-3 rounded m-2">
                        {JSON.stringify(task, null, 2)}
                    </pre>

                    <div className="w-[20%] flex justify-center items-center gap-4">
                        <button
                            type="button"
                            className="w-[100px] h-[50px] bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                            editar
                        </button>
                        <button
                            type="button"
                            className=" w-[100px] h-[50px] bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                            exluir
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}