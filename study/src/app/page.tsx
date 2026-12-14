"use client"
import TodoForm from "./(components)/todo-form";

export default function Home() {

  return (

    <>
      <header className="teste">
        <h3> header da aplicação </h3>
      </header>
      
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">

        <TodoForm></TodoForm>

      </div>

    </>
  );
}
