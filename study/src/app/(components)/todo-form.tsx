
"use client"

import { useActionState } from "react";
import { submitTask, type PostFormState } from "./action";
import { SubmitButton } from "./submitButton";

const initialState: PostFormState = {};

export default function TodoForm() {

    const [state, action ] = useActionState(submitTask, initialState);

    return (
        <form action={action} className="flex flex-col w-[30%] h-[30vw] bg-white text-black items-center p-3 rounded-sm">
            <h1>Formulário</h1>

            <fieldset className="m-3 w-full">
                <label htmlFor="title">Título da tarefa</label>
                <input
                    id="title"
                    name="title"
                    type="text"
                    defaultValue={state.fields?.title}
                    placeholder="Ex: Estudar Next.js"
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                />
                {state.errors?.title && (
                    <p className="mt-1 text-sm text-red-600">{state.errors.title[0]}</p>
                )}
            </fieldset>

            <fieldset className="m-3 w-full">
                <label htmlFor="description">Descrição da task</label>
                <textarea
                    id="description"
                    name="description"
                    defaultValue={state.fields?.description}
                    placeholder="Ex: hoje vou estudar 5 horas de Next.js"
                    className="max-h-30 overflow-y-auto w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                />
                {state.errors?.description && (
                    <p className="mt-1 text-sm text-red-600">{state.errors.description[0]}</p>
                )}
            </fieldset>

            {state.success && <p className="text-sm text-green-600">{state.message}</p>}

            <SubmitButton/>
        </form>
    );
}