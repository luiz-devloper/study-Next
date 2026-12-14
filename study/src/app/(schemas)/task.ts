import { z } from "zod"

export const TaskSchema = z.object({
    title: z
        .string()
        .trim()
        .min(4, "o titulo deve conter pelo menos 4 caracteres")
        .max(80, "o titulo deve conter no maxímo 80 caracteres"),
        description: z
        .string()
        .trim()
        .min(4, "a descrição deve conter pelo menos 4 caracteres")
        .max(120, "a descrição deve conter no maxímo 120 caracteres")
})