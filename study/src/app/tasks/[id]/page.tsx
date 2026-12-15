import { Suspense } from "react";
import { getOne } from "../../(http)/task";

type Props = {
    params: Promise<{ id: string }>;
};

export default function TaskPage({ params }: Props) {
    return (
        <section>
            <h1>dados da task</h1>

            <Suspense fallback={<TaskSkeleton />}>
                <TaskInfo params={params} />
            </Suspense>
        </section>
    );
}

async function TaskInfo({ params }: Props) {
    const { id } = await params;
    const task = await getOne(id);

    if (task == null) return <p>essa task não existe</p>;

    return (
        <div className="flex">
            <pre className="w-[80%] bg-zinc-900 text-green-400 text-sm p-3 rounded m-2">
                {JSON.stringify(task.value, null, 2)}
            </pre>
        </div>
    );
}

function TaskSkeleton() {
    return (
        <div className="flex">
            <div className="w-[80%] h-40 bg-zinc-800 rounded m-2 animate-pulse" />
        </div>
    );
}