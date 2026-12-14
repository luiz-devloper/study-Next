"use server";

import z from "zod";
import { TaskSchema } from "../(schemas)/task";
import { createTask, TaskModel } from "../(http)/task";

export type PostFormState = {
    success?: boolean;
    message?: string;
    errors?: { title?: string[]; description?: string[] };
    fields?: { title: string; description: string };
};

export async function submitTask(
    _prevState: PostFormState,
    formData: FormData
): Promise<PostFormState> {
    const fields = {
        title: String(formData.get("title") ?? ""),
        description: String(formData.get("description") ?? ""),
    };

    const parsed = TaskSchema.safeParse(fields);

    if (!parsed.success) {
        return {
            success: false,
            errors: z.flattenError(parsed.error).fieldErrors,
            fields, // devolve o que foi digitado para não sumir dos inputs
        };
    }

    // salvar no banco aqui usando parsed.data

    const task:TaskModel = {...fields,done:false,timestamp: Date.now(), id:""}
    const result = await createTask(task);

    if(result.isSuccess){
        return { success: true, message: "Task salva!" };
    }else{
        return { success: false, message: "falhou ao salvar Task!" };
    }

}