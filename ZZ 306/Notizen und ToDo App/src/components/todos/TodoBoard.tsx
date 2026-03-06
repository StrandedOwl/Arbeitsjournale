import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Loader2, Search, X, FileText, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import CategoryCard from "./CategoryCard";
import { useTodos, COLORS, Todo, Category } from "@/hooks/useTodos";
import { useNotes } from "@/hooks/useNotes";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const TodoBoard = () => {
  const navigate = useNavigate();
  const [newCategoryName, setNewCategoryName] = useState("");
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeTodo, setActiveTodo] = useState<Todo | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [convertingCategoryId, setConvertingCategoryId] = useState<string | null>(null);

  const {
    categories,
    todos,
    categoriesLoading,
    todosLoading,
    createCategory,
    createTodo,
    toggleTodo,
    deleteTodo,
    updateTodoCategory,
    reorderTodos,
    updateCategory,
    deleteCategory,
    getTodosForCategory,
  } = useTodos();

  const { createNote } = useNotes();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  // Filter todos based on search query
  const filteredTodosMap = useMemo(() => {
    if (!searchQuery.trim() || !categories) return null;
    
    const query = searchQuery.toLowerCase();
    const map = new Map<string, Todo[]>();
    
    categories.forEach(cat => {
      const catTodos = getTodosForCategory(cat.id);
      const filtered = catTodos.filter(todo => 
        todo.title.toLowerCase().includes(query)
      );
      if (filtered.length > 0) {
        map.set(cat.id, filtered);
      }
    });
    
    return map;
  }, [searchQuery, categories, todos]);

  const handleDragStart = (event: DragStartEvent) => {
    const todoId = event.active.id as string;
    const todo = todos?.find((t) => t.id === todoId);
    setActiveTodo(todo || null);
  };

  const handleDragOver = (event: DragOverEvent) => {
    // This enables real-time visual feedback when dragging over categories
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTodo(null);

    if (!over || !todos) return;

    const todoId = active.id as string;
    const overId = over.id as string;

    const draggedTodo = todos.find((t) => t.id === todoId);
    if (!draggedTodo) return;

    // Check if dropped on another todo
    const overTodo = todos.find((t) => t.id === overId);
    
    if (overTodo) {
      // Dropped on another todo
      const sourceCategoryId = draggedTodo.category_id;
      const targetCategoryId = overTodo.category_id;

      if (sourceCategoryId === targetCategoryId) {
        // Reorder within same category
        const categoryTodos = getTodosForCategory(sourceCategoryId!);
        const oldIndex = categoryTodos.findIndex((t) => t.id === todoId);
        const newIndex = categoryTodos.findIndex((t) => t.id === overId);

        if (oldIndex !== newIndex) {
          const reordered = arrayMove(categoryTodos, oldIndex, newIndex);
          const updates = reordered.map((todo, index) => ({
            id: todo.id,
            position: index,
          }));
          reorderTodos.mutate(updates);
        }
      } else {
        // Move to different category at specific position
        const targetTodos = getTodosForCategory(targetCategoryId!);
        const targetIndex = targetTodos.findIndex((t) => t.id === overId);
        
        // Update positions of target category todos
        const newTargetTodos = [...targetTodos];
        newTargetTodos.splice(targetIndex, 0, { ...draggedTodo, category_id: targetCategoryId });
        
        const updates = newTargetTodos.map((todo, index) => ({
          id: todo.id,
          position: index,
        }));
        
        // First update category, then positions
        updateTodoCategory.mutate({ 
          id: todoId, 
          categoryId: targetCategoryId!, 
          position: targetIndex 
        }, {
          onSuccess: () => {
            // Update other positions
            const otherUpdates = updates.filter(u => u.id !== todoId);
            if (otherUpdates.length > 0) {
              reorderTodos.mutate(otherUpdates);
            }
          }
        });
      }
    } else {
      // Dropped on a category (empty area)
      const targetCategoryId = overId;
      const isCategory = categories?.some((c) => c.id === targetCategoryId);

      if (isCategory && draggedTodo.category_id !== targetCategoryId) {
        updateTodoCategory.mutate({ id: todoId, categoryId: targetCategoryId });
      }
    }
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      createCategory.mutate(
        { name: newCategoryName.trim(), color: selectedColor },
        {
          onSuccess: () => {
            setNewCategoryName("");
            setSelectedColor(COLORS[0]);
            setDialogOpen(false);
          },
        }
      );
    }
  };

  const handleConvertToNote = async (category: Category) => {
    const categoryTodos = getTodosForCategory(category.id);
    
    if (categoryTodos.length === 0) {
      toast({
        title: "Keine ToDos",
        description: "Diese Kategorie hat keine ToDos zum Konvertieren.",
        variant: "destructive",
      });
      return;
    }

    setConvertingCategoryId(category.id);
    try {
      const { data, error } = await supabase.functions.invoke('ai-convert', {
        body: { 
          type: 'todos-to-note', 
          todos: categoryTodos.map(t => ({ title: t.title }))
        }
      });

      if (error) throw error;

      if (data.title && data.content) {
        await createNote.mutateAsync({
          title: data.title,
          content: data.content
        });
        
        toast({
          title: "Notiz erstellt",
          description: "Die ToDos wurden erfolgreich in eine Notiz umgewandelt.",
        });
      }
    } catch (error) {
      console.error('Error converting todos to note:', error);
      toast({
        title: "Fehler",
        description: error instanceof Error ? error.message : "Konvertierung fehlgeschlagen",
        variant: "destructive",
      });
    } finally {
      setConvertingCategoryId(null);
    }
  };

  if (categoriesLoading || todosLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const CategoryDialog = (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        {categories && categories.length === 0 ? (
          <Button size="lg" data-tutorial="add-category">
            <Plus className="h-4 w-4 mr-2" />
            Erste Kategorie erstellen
          </Button>
        ) : (
          <button 
            className="min-h-[200px] rounded-2xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/30 transition-colors flex flex-col items-center justify-center gap-3 text-muted-foreground hover:text-foreground"
            data-tutorial="add-category"
          >
            <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
              <Plus className="h-6 w-6" />
            </div>
            <span className="font-medium">Neue Kategorie</span>
          </button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Neue Kategorie</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleCreateCategory} className="space-y-5 pt-2">
          <Input
            placeholder="z.B. Arbeit, Privat, Einkauf..."
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            className="h-11"
            autoFocus
            data-tutorial="category-input"
          />
          <div>
            <p className="text-sm font-medium mb-3">Farbe</p>
            <div className="flex gap-3">
              {COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`w-9 h-9 rounded-full transition-all ${
                    selectedColor === color
                      ? "ring-2 ring-offset-2 ring-offset-background ring-primary scale-110"
                      : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                />
              ))}
            </div>
          </div>
          <Button
            type="submit"
            className="w-full h-11"
            disabled={createCategory.isPending || !newCategoryName.trim()}
          >
            {createCategory.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Erstellen
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );

  if (categories && categories.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted mb-4">
          <Plus className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="font-semibold text-foreground mb-1">Noch keine Kategorien</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Erstelle deine erste Kategorie, um ToDos zu organisieren
        </p>
        {CategoryDialog}
      </div>
    );
  }

  const displayCategories = filteredTodosMap 
    ? categories?.filter(cat => filteredTodosMap.has(cat.id))
    : categories;

  return (
    <div className="space-y-5">
      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="ToDos durchsuchen..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-10 h-11 bg-muted/30"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Search Results Info */}
      {searchQuery && (
        <p className="text-sm text-muted-foreground">
          {filteredTodosMap && filteredTodosMap.size > 0 
            ? `${Array.from(filteredTodosMap.values()).flat().length} Ergebnisse gefunden`
            : "Keine Ergebnisse gefunden"}
        </p>
      )}

      <DndContext 
        sensors={sensors} 
        collisionDetection={closestCorners}
        onDragStart={handleDragStart} 
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayCategories?.map((category) => (
            <div key={category.id} className="relative">
              <CategoryCard
                category={category}
                todos={filteredTodosMap?.get(category.id) || getTodosForCategory(category.id)}
                onCreateTodo={(title, catId) => createTodo.mutate({ title, categoryId: catId })}
                onToggleTodo={(id, completed) => toggleTodo.mutate({ id, completed })}
                onDeleteTodo={(id) => deleteTodo.mutate(id)}
                onUpdateCategory={(id, name) => updateCategory.mutate({ id, name })}
                onDeleteCategory={(id) => deleteCategory.mutate(id)}
                isPending={createTodo.isPending}
                isSearching={!!searchQuery}
                onConvertToNote={() => handleConvertToNote(category)}
                isConverting={convertingCategoryId === category.id}
              />
            </div>
          ))}
          {!searchQuery && CategoryDialog}
        </div>

        <DragOverlay dropAnimation={null}>
          {activeTodo ? (
            <div className="py-2 px-3 rounded-lg bg-card border border-primary shadow-xl scale-105">
              <span className="text-sm font-medium">{activeTodo.title}</span>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default TodoBoard;
