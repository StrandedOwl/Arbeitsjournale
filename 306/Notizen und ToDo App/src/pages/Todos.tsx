import { CheckSquare } from "lucide-react";
import TodoBoard from "@/components/todos/TodoBoard";

const Todos = () => {
  return (
    <main className="flex-1 p-6 md:p-8">
      <div className="max-w-5xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[hsl(var(--c-todo-bg))] flex items-center justify-center">
            <CheckSquare className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Meine ToDos</h1>
            <p className="text-sm text-muted-foreground">Organisiere deine Aufgaben in Kategorien</p>
          </div>
        </div>

        <TodoBoard />
      </div>
    </main>
  );
};

export default Todos;
