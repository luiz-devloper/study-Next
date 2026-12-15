// components/task-modal.tsx
"use client";

import { useState, type ReactNode } from "react";
import { useModalStore } from "../(states)/modal-state";
import { updateTask } from "../(http)/task";

// se você já tem esse tipo no projeto, importe ele no lugar deste
type Task = {
    id: string;
    title: string;
    description: string;
    done: boolean;
    timestamp: number;
};

type TaskModalProps = {
    onSave: (task: Task) => Promise<void>;
};


export function TaskModal() {
    const isOpen = useModalStore((s) => s.isOpen);
    const task = useModalStore((s) => s.task);
    const close = useModalStore((s) => s.close);

    const onSave = async (task: Task) => {
        await updateTask(task);                    
    };

    if (!isOpen || !task) return null;

    return (
        <div
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) close();
            }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-zinc-900 text-white p-6 rounded-lg w-[500px]">
                <h2 className="text-lg font-semibold mb-4">Editar task</h2>
                <TaskForm key={task.id} task={task} onSave={onSave} onClose={close} />
            </div>
        </div>
    );
}

const fieldClass =
    "[field-sizing:content] min-w-8 max-w-full rounded bg-transparent px-1 outline-none " +
    "cursor-pointer hover:bg-zinc-800 focus:cursor-text focus:bg-zinc-800 focus:ring-1 focus:ring-green-500";

type TaskFormProps = TaskModalProps & {
    task: Task;
    onClose: () => void;
};

function TaskForm({ task, onSave, onClose }: TaskFormProps) {
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description);
    const [done, setDone] = useState(task.done);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    async function handleSave() {
        setSaving(true);
        setError("");

        try {
            await onSave({
                ...task,
                title: title.trim(),
                description: description.trim(),
                done,
            });
            onClose();
        } catch {
            setError("Não foi possível salvar a task.");
            setSaving(false);
        }
    }

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                handleSave();
            }}>
            <div className="font-mono text-sm text-green-400">
                <div>{"{"}</div>

                <Row name="title">
                    "
                    <input
                        aria-label="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className={fieldClass}
                    />
                    ",
                </Row>

                <Row name="description">
                    "
                    <textarea
                        aria-label="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={1}
                        className={`${fieldClass} resize-none`}
                    />
                    ",
                </Row>

                <Row name="done">
                    <button
                        type="button"
                        aria-label={`done: ${done}`}
                        onClick={() => setDone((prev) => !prev)}
                        className={fieldClass}>
                        {String(done)}
                    </button>
                    ,
                </Row>

                <Row name="timestamp">
                    <span className="px-1 text-zinc-500">{task.timestamp}</span>,
                </Row>

                <Row name="id">
                    <span className="px-1 text-zinc-500 break-all">"{task.id}"</span>
                </Row>

                <div>{"}"}</div>
            </div>

            {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

            <div className="mt-4 flex gap-2">
                <button
                    type="submit"
                    disabled={saving}
                    className="bg-green-600 px-4 py-2 rounded disabled:opacity-50">
                    {saving ? "salvando..." : "salvar"}
                </button>
                <button type="button" onClick={onClose} className="bg-red-600 px-4 py-2 rounded">
                    fechar
                </button>
            </div>
        </form>
    );
}

function Row({ name, children }: { name: string; children: ReactNode }) {
    return (
        <div className="flex items-start pl-4 py-0.5">
            <span className="shrink-0">"{name}":&nbsp;</span>
            {children}
        </div>
    );
}