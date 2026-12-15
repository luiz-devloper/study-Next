
"use client";

import { deleteTask, TaskModel } from "../(http)/task";
import { useModalStore } from "../(states)/modal-state";


export function TaskAction({ task }: { task: TaskModel }) {

     const open = useModalStore((s) => s.open);

     const dropTask = async (task: TaskModel) => {
        await deleteTask(task);
    };
    

    return (
        <div className="w-[20%] flex justify-center items-center gap-4">
            <button
                type="button"
                onClick={() => open(task)}
                className="w-[100px] h-[50px] bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                editar
            </button>
            <button
                type="button"
                onClick={() => dropTask(task)}
                className=" w-[100px] h-[50px] bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                exluir
            </button>
        </div>
    )
}