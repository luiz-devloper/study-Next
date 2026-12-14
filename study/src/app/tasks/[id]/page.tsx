import { getOne } from "../../(http)/task";

type Props = {
    params: Promise<{ id: string }>;
};


export async function TaskInfo({ params }: Props) {

    const { id } = await params;
    const task = await getOne(id);

    if (task == null) return (<h1> essa task não existe </h1>)

    return (
        <section>
            <h1> dados da tasks</h1>
            <div className="flex">
                <pre className="w-[80%] bg-zinc-900 text-green-400 text-sm p-3 rounded m-2">
                    {JSON.stringify(task, null, 2)}
                </pre>
            </div>
        </section>
    )
}




