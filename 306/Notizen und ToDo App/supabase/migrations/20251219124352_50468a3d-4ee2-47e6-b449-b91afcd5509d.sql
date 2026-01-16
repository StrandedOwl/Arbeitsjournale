-- Add position field to todos for ordering within categories
ALTER TABLE public.todos 
ADD COLUMN position integer NOT NULL DEFAULT 0;

-- Create index for efficient ordering
CREATE INDEX idx_todos_category_position ON public.todos (category_id, position);

-- Update existing todos to have sequential positions within their categories
WITH ranked AS (
  SELECT id, ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY created_at) - 1 as new_position
  FROM public.todos
)
UPDATE public.todos t
SET position = r.new_position
FROM ranked r
WHERE t.id = r.id;