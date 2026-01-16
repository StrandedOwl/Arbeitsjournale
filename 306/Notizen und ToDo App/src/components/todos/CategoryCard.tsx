import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Loader2, MoreHorizontal, Pencil, Trash2, FileText, Sparkles } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DraggableTodo from "./DraggableTodo";
import type { Todo, Category } from "@/hooks/useTodos";

export interface CategoryCardProps {
  category: Category;
  todos: Todo[];
  onCreateTodo: (title: string, categoryId: string) => void;
  onToggleTodo: (id: string, completed: boolean) => void;
  onDeleteTodo: (id: string) => void;
  onUpdateCategory: (id: string, name: string) => void;
  onDeleteCategory: (id: string) => void;
  isPending?: boolean;
  isSearching?: boolean;
  onConvertToNote?: () => void;
  isConverting?: boolean;
}

const CategoryCard = ({
  category,
  todos,
  onCreateTodo,
  onToggleTodo,
  onDeleteTodo,
  onUpdateCategory,
  onDeleteCategory,
  isPending,
  isSearching,
  onConvertToNote,
  isConverting,
}: CategoryCardProps) => {
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(category.name);

  const { setNodeRef, isOver } = useDroppable({
    id: category.id,
  });

  const completedCount = todos.filter((t) => t.completed).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodoTitle.trim()) {
      onCreateTodo(newTodoTitle.trim(), category.id);
      setNewTodoTitle("");
    }
  };

  const handleSaveEdit = () => {
    if (editName.trim() && editName !== category.name) {
      onUpdateCategory(category.id, editName.trim());
    }
    setIsEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      className={`group rounded-2xl bg-card border overflow-hidden transition-all duration-200 ${
        isOver 
          ? "ring-2 ring-primary border-primary scale-[1.02] shadow-lg" 
          : "border-border hover:shadow-lg"
      }`}
    >
      {/* Color Bar */}
      <div 
        className={`h-1.5 transition-all ${isOver ? "h-2" : ""}`} 
        style={{ backgroundColor: category.color }} 
      />

      {/* Header */}
      <div className="p-4 pb-3">
        <div className="flex items-start justify-between gap-2">
          {isEditing ? (
            <Input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onBlur={handleSaveEdit}
              onKeyDown={(e) => e.key === "Enter" && handleSaveEdit()}
              className="h-8 text-base font-semibold"
              autoFocus
            />
          ) : (
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">{category.name}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {completedCount}/{todos.length} erledigt
              </p>
            </div>
          )}

          {!isEditing && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => {
                    setEditName(category.name);
                    setIsEditing(true);
                  }}
                >
                  <Pencil className="h-4 w-4 mr-2" />
                  Umbenennen
                </DropdownMenuItem>
                {onConvertToNote && (
                  <DropdownMenuItem
                    onClick={onConvertToNote}
                    disabled={isConverting || todos.length === 0}
                  >
                    {isConverting ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4 mr-2" />
                    )}
                    Als Notiz speichern
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive"
                  onClick={() => onDeleteCategory(category.id)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Löschen
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Todo List */}
      <div className="px-4 pb-2 space-y-0.5 max-h-72 overflow-y-auto min-h-[80px]">
        <SortableContext items={todos.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {todos.map((todo) => (
            <DraggableTodo
              key={todo.id}
              todo={todo}
              onToggle={onToggleTodo}
              onDelete={onDeleteTodo}
            />
          ))}
        </SortableContext>
        {todos.length === 0 && (
          <div className={`flex items-center justify-center py-6 ${isOver ? "bg-primary/5 rounded-lg border-2 border-dashed border-primary/30" : ""}`}>
            <p className="text-xs text-muted-foreground text-center">
              {isOver ? "Hier ablegen" : "Ziehe ToDos hierher oder erstelle neue"}
            </p>
          </div>
        )}
      </div>

      {/* Add Todo - hide when searching */}
      {!isSearching && (
        <form onSubmit={handleSubmit} className="p-4 pt-2 border-t border-border/50" data-tutorial="todo-form">
          <div className="flex gap-2">
            <Input
              placeholder="ToDo hinzufügen..."
              value={newTodoTitle}
              onChange={(e) => setNewTodoTitle(e.target.value)}
              className="h-9 bg-muted/30 border-0 focus-visible:ring-1"
            />
            <Button
              type="submit"
              size="icon"
              className="h-9 w-9 shrink-0"
              disabled={isPending || !newTodoTitle.trim()}
              data-tutorial="add-todo"
            >
              {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default CategoryCard;
