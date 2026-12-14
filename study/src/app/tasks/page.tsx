
import { Suspense } from "react"
import { TaskList } from "../(components)/taskList"

export default function Tasks(){

    return (
        <section>
            <h1> lista de tasks teste</h1>
            <Suspense fallback={<p>Carregando tasks...</p>}>
                <TaskList/>
            </Suspense>
        </section>
    )
}