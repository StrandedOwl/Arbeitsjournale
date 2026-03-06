import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, GripVertical } from "lucide-react";
import type { Todo } from "@/hooks/useTodos";

interface DraggableTodoProps {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
}

const DraggableTodo = ({ todo, onToggle, onDelete }: DraggableTodoProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group/item flex items-center gap-2 py-2 px-2 -mx-2 rounded-lg hover:bg-muted/50 transition-colors bg-card"
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab opacity-0 group-hover/item:opacity-60 hover:!opacity-100 transition-opacity touch-none"
      >
        <GripVertical className="h-4 w-4 text-muted-foreground" />
      </button>
      <Checkbox
        checked={todo.completed}
        onCheckedChange={(checked) => onToggle(todo.id, checked as boolean)}
        className="shrink-0"
      />
      <span
        className={`flex-1 text-sm leading-tight ${
          todo.completed ? "line-through text-muted-foreground" : "text-foreground"
        }`}
      >
        {todo.title}
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6 opacity-0 group-hover/item:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
        onClick={() => onDelete(todo.id)}
      >
        <Trash2 className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
};

export default DraggableTodo;
