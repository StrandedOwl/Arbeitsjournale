import { CheckSquare, Clock, CheckCircle2 } from "lucide-react";
import { useTodos } from "@/hooks/useTodos";
import { useNavigate } from "react-router-dom";

const TodoSummary = () => {
  const { todos, categories, todosLoading, categoriesLoading } = useTodos();
  const navigate = useNavigate();

  if (todosLoading || categoriesLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-5 rounded-xl border border-border bg-card animate-pulse">
            <div className="h-10 w-10 rounded-lg bg-muted mb-3" />
            <div className="h-6 w-12 bg-muted rounded mb-1" />
            <div className="h-4 w-24 bg-muted rounded" />
          </div>
        ))}
      </div>
    );
  }

  const totalTodos = todos?.length || 0;
  const completedTodos = todos?.filter((t) => t.completed).length || 0;
  const pendingTodos = totalTodos - completedTodos;
  const totalCategories = categories?.length || 0;

  const stats = [
    {
      label: "Offen",
      value: pendingTodos,
      icon: Clock,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Erledigt",
      value: completedTodos,
      icon: CheckCircle2,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      label: "Kategorien",
      value: totalCategories,
      icon: CheckSquare,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ];

  // Get the most recent pending todos (max 5)
  const recentPending = todos
    ?.filter((t) => !t.completed)
    .slice(0, 5) || [];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-5 rounded-xl border border-border bg-card hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => navigate("/dashboard/todos")}
          >
            <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center mb-3`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Pending Todos */}
      {recentPending.length > 0 && (
        <div className="p-5 rounded-xl border border-border bg-card">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            Anstehende ToDos
          </h3>
          <div className="space-y-2">
            {recentPending.map((todo) => {
              const category = categories?.find((c) => c.id === todo.category_id);
              return (
                <div
                  key={todo.id}
                  className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => navigate("/dashboard/todos")}
                >
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: category?.color || "#6366f1" }}
                  />
                  <span className="text-sm text-foreground flex-1 truncate">{todo.title}</span>
                  {category && (
                    <span className="text-xs text-muted-foreground">{category.name}</span>
                  )}
                </div>
              );
            })}
          </div>
          {pendingTodos > 5 && (
            <button
              onClick={() => navigate("/dashboard/todos")}
              className="text-sm text-primary hover:underline mt-3"
            >
              +{pendingTodos - 5} weitere anzeigen
            </button>
          )}
        </div>
      )}

      {totalTodos === 0 && (
        <div className="p-6 rounded-xl border border-border bg-card text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-muted mb-3">
            <CheckSquare className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground mb-1">Keine ToDos vorhanden</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Erstelle deine ersten ToDos, um loszulegen.
          </p>
          <button
            onClick={() => navigate("/dashboard/todos")}
            className="text-sm text-primary hover:underline"
          >
            Zu den ToDos →
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoSummary;
