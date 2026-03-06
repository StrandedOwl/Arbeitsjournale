import { useOutletContext } from "react-router-dom";
import TodoSummary from "@/components/dashboard/TodoSummary";
import { User } from "@supabase/supabase-js";

interface DashboardContext {
  user: User | null;
  username: string | null;
}

const Dashboard = () => {
  const { user, username } = useOutletContext<DashboardContext>();
  const displayName = username || user?.email?.split("@")[0] || "Benutzer";

  return (
    <main className="flex-1 p-6 md:p-8">
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Willkommen zurück, {displayName}!
        </h1>
        <p className="text-muted-foreground mb-8">
          Hier ist eine Übersicht deiner ToDos.
        </p>

        <TodoSummary />
      </div>
    </main>
  );
};

export default Dashboard;
