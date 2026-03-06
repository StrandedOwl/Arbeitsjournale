import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface Category {
  id: string;
  name: string;
  color: string;
  created_at: string;
}

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  category_id: string | null;
  created_at: string;
  position: number;
}

export const COLORS = [
  "#6366f1",
  "#ec4899",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#06b6d4",
  "#f43f5e",
  "#84cc16",
];

export const useTodos = () => {
  const queryClient = useQueryClient();

  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) throw error;
      return data as Category[];
    },
  });

  const { data: todos, isLoading: todosLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("todos")
        .select("*")
        .order("position", { ascending: true });

      if (error) throw error;
      return data as Todo[];
    },
  });

  const createCategory = useMutation({
    mutationFn: async ({ name, color }: { name: string; color: string }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Nicht angemeldet");

      const { data, error } = await supabase.from("categories").insert({
        name,
        color,
        user_id: user.id,
      }).select().single();

      if (error) throw error;
      return data as Category;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Kategorie erstellt");
    },
    onError: () => {
      toast.error("Fehler beim Erstellen");
    },
  });

  const createTodo = useMutation({
    mutationFn: async ({ title, categoryId }: { title: string; categoryId: string }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Nicht angemeldet");

      // Get max position for the category
      const categoryTodos = todos?.filter(t => t.category_id === categoryId) || [];
      const maxPosition = categoryTodos.length > 0 
        ? Math.max(...categoryTodos.map(t => t.position)) + 1 
        : 0;

      const { error } = await supabase.from("todos").insert({
        title,
        user_id: user.id,
        category_id: categoryId,
        position: maxPosition,
      });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: () => {
      toast.error("Fehler beim Erstellen");
    },
  });

  const toggleTodo = useMutation({
    mutationFn: async ({ id, completed }: { id: string; completed: boolean }) => {
      const { error } = await supabase
        .from("todos")
        .update({ completed })
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const deleteTodo = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("todos").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const updateTodoCategory = useMutation({
    mutationFn: async ({ id, categoryId, position }: { id: string; categoryId: string; position?: number }) => {
      const updateData: { category_id: string; position?: number } = { category_id: categoryId };
      
      if (position !== undefined) {
        updateData.position = position;
      } else {
        // Get max position for target category
        const categoryTodos = todos?.filter(t => t.category_id === categoryId) || [];
        updateData.position = categoryTodos.length > 0 
          ? Math.max(...categoryTodos.map(t => t.position)) + 1 
          : 0;
      }

      const { error } = await supabase
        .from("todos")
        .update(updateData)
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const updateTodoPosition = useMutation({
    mutationFn: async ({ id, position }: { id: string; position: number }) => {
      const { error } = await supabase
        .from("todos")
        .update({ position })
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const reorderTodos = useMutation({
    mutationFn: async (updates: { id: string; position: number }[]) => {
      // Update all positions in parallel
      const promises = updates.map(({ id, position }) =>
        supabase.from("todos").update({ position }).eq("id", id)
      );
      
      const results = await Promise.all(promises);
      const error = results.find(r => r.error)?.error;
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const updateCategory = useMutation({
    mutationFn: async ({ id, name }: { id: string; name: string }) => {
      const { error } = await supabase
        .from("categories")
        .update({ name })
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Kategorie aktualisiert");
    },
  });

  const deleteCategory = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("categories").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      toast.success("Kategorie gelöscht");
    },
  });

  const getTodosForCategory = (categoryId: string) => {
    return todos
      ?.filter((todo) => todo.category_id === categoryId)
      .sort((a, b) => a.position - b.position) || [];
  };

  return {
    categories,
    todos,
    categoriesLoading,
    todosLoading,
    createCategory,
    createTodo,
    toggleTodo,
    deleteTodo,
    updateTodoCategory,
    updateTodoPosition,
    reorderTodos,
    updateCategory,
    deleteCategory,
    getTodosForCategory,
  };
};
