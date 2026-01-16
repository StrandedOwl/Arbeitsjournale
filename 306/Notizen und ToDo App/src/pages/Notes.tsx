import { useState } from "react";
import { useNotes, Note } from "@/hooks/useNotes";
import { useTodos } from "@/hooks/useTodos";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Plus, Trash2, Search, FileText, Sparkles, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { de } from "date-fns/locale";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Notes = () => {
  const { notes, isLoading, createNote, updateNote, deleteNote } = useNotes();
  const { categories, createTodo, createCategory } = useTodos();
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [isConverting, setIsConverting] = useState(false);
  const [showCategoryDialog, setShowCategoryDialog] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [extractedTodos, setExtractedTodos] = useState<{ title: string }[]>([]);
  const [newCategoryName, setNewCategoryName] = useState("");

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (note.content?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
  );

  const handleCreateNote = async () => {
    const result = await createNote.mutateAsync({
      title: "Neue Notiz",
      content: "",
    });
    if (result) {
      setSelectedNote(result as Note);
      setEditTitle("Neue Notiz");
      setEditContent("");
    }
  };

  const handleSelectNote = (note: Note) => {
    if (selectedNote && (editTitle !== selectedNote.title || editContent !== (selectedNote.content || ""))) {
      updateNote.mutate({ id: selectedNote.id, title: editTitle, content: editContent });
    }
    setSelectedNote(note);
    setEditTitle(note.title);
    setEditContent(note.content || "");
  };

  const handleSaveNote = () => {
    if (selectedNote) {
      updateNote.mutate({ id: selectedNote.id, title: editTitle, content: editContent });
    }
  };

  const handleDeleteNote = (id: string) => {
    deleteNote.mutate(id);
    if (selectedNote?.id === id) {
      setSelectedNote(null);
      setEditTitle("");
      setEditContent("");
    }
  };

  const handleConvertToTodos = async () => {
    if (!selectedNote || !editContent.trim()) {
      toast({
        title: "Keine Inhalte",
        description: "Die Notiz hat keinen Inhalt zum Konvertieren.",
        variant: "destructive",
      });
      return;
    }

    setIsConverting(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-convert', {
        body: { type: 'note-to-todos', content: editContent }
      });

      if (error) throw error;

      if (data.todos && data.todos.length > 0) {
        setExtractedTodos(data.todos);
        setShowCategoryDialog(true);
      } else {
        toast({
          title: "Keine Aufgaben gefunden",
          description: "Die KI konnte keine Aufgaben aus dieser Notiz extrahieren.",
        });
      }
    } catch (error) {
      console.error('Error converting note to todos:', error);
      toast({
        title: "Fehler",
        description: error instanceof Error ? error.message : "Konvertierung fehlgeschlagen",
        variant: "destructive",
      });
    } finally {
      setIsConverting(false);
    }
  };

  const handleCreateTodos = async () => {
    let categoryId = selectedCategoryId;

    if (selectedCategoryId === "new" && newCategoryName.trim()) {
      try {
        const result = await createCategory.mutateAsync({
          name: newCategoryName.trim(),
          color: "#6366f1"
        });
        if (result) {
          categoryId = result.id;
        }
      } catch (error) {
        toast({
          title: "Fehler",
          description: "Kategorie konnte nicht erstellt werden",
          variant: "destructive",
        });
        return;
      }
    }

    if (!categoryId || categoryId === "new") {
      toast({
        title: "Kategorie auswählen",
        description: "Bitte wähle eine Kategorie aus oder erstelle eine neue.",
        variant: "destructive",
      });
      return;
    }

    try {
      for (const todo of extractedTodos) {
        await createTodo.mutateAsync({ title: todo.title, categoryId });
      }
      toast({
        title: "ToDos erstellt",
        description: `${extractedTodos.length} ToDos wurden erfolgreich erstellt.`,
      });
      setShowCategoryDialog(false);
      setExtractedTodos([]);
      setSelectedCategoryId("");
      setNewCategoryName("");
    } catch (error) {
      toast({
        title: "Fehler",
        description: "ToDos konnten nicht erstellt werden",
        variant: "destructive",
      });
    }
  };

  return (
    <main className="flex-1 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Notizen</h1>
          <Button onClick={handleCreateNote} disabled={createNote.isPending} data-tutorial="add-note">
            <Plus className="h-4 w-4 mr-2" />
            Neue Notiz
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
          {/* Notes List */}
          <Card className="lg:col-span-1 flex flex-col">
            <CardHeader className="pb-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Notizen durchsuchen..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto space-y-2 pt-0">
              {isLoading ? (
                <p className="text-muted-foreground text-center py-4">Laden...</p>
              ) : filteredNotes.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>Keine Notizen vorhanden</p>
                </div>
              ) : (
                filteredNotes.map((note) => (
                  <div
                    key={note.id}
                    onClick={() => handleSelectNote(note)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors border ${
                      selectedNote?.id === note.id
                        ? "bg-primary/10 border-primary/30"
                        : "hover:bg-secondary border-transparent"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{note.title}</h3>
                        <p className="text-sm text-muted-foreground truncate">
                          {note.content || "Keine Inhalte"}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {format(new Date(note.updated_at), "dd. MMM yyyy, HH:mm", { locale: de })}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteNote(note.id);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Note Editor */}
          <Card className="lg:col-span-2 flex flex-col">
            {selectedNote ? (
              <>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onBlur={handleSaveNote}
                      placeholder="Titel"
                      className="text-xl font-semibold border-none shadow-none px-0 focus-visible:ring-0 flex-1"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleConvertToTodos}
                      disabled={isConverting || !editContent.trim()}
                      className="shrink-0"
                      data-tutorial="convert-note"
                    >
                      {isConverting ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : (
                        <Sparkles className="h-4 w-4 mr-2" />
                      )}
                      In ToDos umwandeln
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col pt-0" data-tutorial="note-editor">
                  <Textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    onBlur={handleSaveNote}
                    placeholder="Schreibe deine Notiz hier..."
                    className="flex-1 resize-none border-none shadow-none focus-visible:ring-0 text-base"
                  />
                </CardContent>
              </>
            ) : (
              <CardContent className="flex-1 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <FileText className="h-16 w-16 mx-auto mb-4 opacity-30" />
                  <p>Wähle eine Notiz aus oder erstelle eine neue</p>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      </div>

      {/* Category Selection Dialog */}
      <Dialog open={showCategoryDialog} onOpenChange={setShowCategoryDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Kategorie für ToDos wählen</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div>
              <p className="text-sm text-muted-foreground mb-3">
                {extractedTodos.length} Aufgaben gefunden:
              </p>
              <ul className="text-sm space-y-1 max-h-40 overflow-y-auto">
                {extractedTodos.map((todo, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {todo.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Kategorie</label>
              <Select value={selectedCategoryId} onValueChange={setSelectedCategoryId}>
                <SelectTrigger>
                  <SelectValue placeholder="Kategorie auswählen..." />
                </SelectTrigger>
                <SelectContent>
                  {categories?.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      <div className="flex items-center gap-2">
                        <span 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: cat.color || '#6366f1' }}
                        />
                        {cat.name}
                      </div>
                    </SelectItem>
                  ))}
                  <SelectItem value="new">+ Neue Kategorie erstellen</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {selectedCategoryId === "new" && (
              <Input
                placeholder="Name der neuen Kategorie..."
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
            )}

            <Button 
              className="w-full" 
              onClick={handleCreateTodos}
              disabled={!selectedCategoryId || (selectedCategoryId === "new" && !newCategoryName.trim())}
            >
              ToDos erstellen
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
};

export default Notes;
