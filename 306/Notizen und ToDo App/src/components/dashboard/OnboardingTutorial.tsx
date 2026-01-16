import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, ArrowRight, CheckCircle2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface OnboardingTutorialProps {
  userId: string;
  onComplete: () => void;
  isReplay?: boolean;
}

type TutorialStep = 
  | "welcome"
  | "click-todos"
  | "create-category"
  | "create-todo"
  | "click-notes"
  | "create-note"
  | "write-note"
  | "convert-note"
  | "complete";

const STEPS: { key: TutorialStep; title: string; description: string }[] = [
  { key: "welcome", title: "Willkommen! 👋", description: "Lass uns gemeinsam durch die App gehen" },
  { key: "click-todos", title: "ToDos öffnen", description: "Klicke auf 'ToDos' in der Sidebar links" },
  { key: "create-category", title: "Kategorie erstellen", description: "Gib einen Namen ein und klicke auf 'Erstellen'" },
  { key: "create-todo", title: "ToDo erstellen", description: "Tippe einen ToDo-Text ein und klicke auf +" },
  { key: "click-notes", title: "Notizen öffnen", description: "Klicke auf 'Notizen' in der Sidebar" },
  { key: "create-note", title: "Notiz erstellen", description: "Klicke auf 'Neue Notiz'" },
  { key: "write-note", title: "Notiz schreiben", description: "Schreibe etwas in deine Notiz (für die KI-Konvertierung)" },
  { key: "convert-note", title: "KI-Konvertierung", description: "Klicke auf 'In ToDos umwandeln'" },
  { key: "complete", title: "Geschafft! 🎉", description: "Du kennst jetzt alle wichtigen Funktionen" },
];

const OnboardingTutorial = ({ userId, onComplete, isReplay = false }: OnboardingTutorialProps) => {
  const [currentStep, setCurrentStep] = useState<TutorialStep>("welcome");
  const [initialCategoryCount, setInitialCategoryCount] = useState<number | null>(null);
  const [initialTodoCount, setInitialTodoCount] = useState<number | null>(null);
  const [initialNoteCount, setInitialNoteCount] = useState<number | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  const currentStepIndex = STEPS.findIndex(s => s.key === currentStep);
  const stepInfo = STEPS[currentStepIndex];

  // Track initial counts
  useEffect(() => {
    const fetchInitialCounts = async () => {
      const [categories, todos, notes] = await Promise.all([
        supabase.from("categories").select("id", { count: "exact" }).eq("user_id", userId),
        supabase.from("todos").select("id", { count: "exact" }).eq("user_id", userId),
        supabase.from("notes").select("id", { count: "exact" }).eq("user_id", userId),
      ]);
      setInitialCategoryCount(categories.count ?? 0);
      setInitialTodoCount(todos.count ?? 0);
      setInitialNoteCount(notes.count ?? 0);
    };
    fetchInitialCounts();
  }, [userId]);

  // Watch for navigation and data changes
  useEffect(() => {
    if (currentStep === "click-todos" && location.pathname === "/dashboard/todos") {
      setCurrentStep("create-category");
    } else if (currentStep === "click-notes" && location.pathname === "/dashboard/notes") {
      setCurrentStep("create-note");
    }
  }, [location.pathname, currentStep]);

  // Poll for data changes
  useEffect(() => {
    if (initialCategoryCount === null || initialTodoCount === null || initialNoteCount === null) return;

    const checkForChanges = async () => {
      if (currentStep === "create-category") {
        const { count } = await supabase
          .from("categories")
          .select("id", { count: "exact" })
          .eq("user_id", userId);
        if (count !== null && count > initialCategoryCount) {
          setInitialCategoryCount(count);
          setCurrentStep("create-todo");
        }
      } else if (currentStep === "create-todo") {
        const { count } = await supabase
          .from("todos")
          .select("id", { count: "exact" })
          .eq("user_id", userId);
        if (count !== null && count > initialTodoCount) {
          setInitialTodoCount(count);
          setCurrentStep("click-notes");
        }
      } else if (currentStep === "create-note") {
        const { count } = await supabase
          .from("notes")
          .select("id", { count: "exact" })
          .eq("user_id", userId);
        if (count !== null && count > initialNoteCount) {
          setInitialNoteCount(count);
          setCurrentStep("write-note");
        }
      } else if (currentStep === "write-note") {
        // Check if any note has content
        const { data: notesWithContent } = await supabase
          .from("notes")
          .select("content")
          .eq("user_id", userId)
          .not("content", "is", null)
          .not("content", "eq", "");
        
        if (notesWithContent && notesWithContent.length > 0) {
          setCurrentStep("convert-note");
        }
      }
    };

    const interval = setInterval(checkForChanges, 1000);
    return () => clearInterval(interval);
  }, [currentStep, userId, initialCategoryCount, initialTodoCount, initialNoteCount]);

  const handleStart = () => {
    setCurrentStep("click-todos");
  };

  const handleSkipConversion = () => {
    setCurrentStep("complete");
  };

  const handleComplete = async () => {
    try {
      await supabase
        .from("profiles")
        .update({ tutorial_completed: true })
        .eq("user_id", userId);

      onComplete();
      toast({
        title: "Tutorial abgeschlossen! 🎉",
        description: "Du bist jetzt bereit loszulegen.",
      });
    } catch (error) {
      console.error("Error completing tutorial:", error);
      onComplete();
    }
  };

  const handleSkip = async () => {
    await supabase
      .from("profiles")
      .update({ tutorial_completed: true })
      .eq("user_id", userId);
    onComplete();
  };

  // Determine highlight position based on step
  const getHighlightTarget = (): string | null => {
    switch (currentStep) {
      case "click-todos":
        return "[data-tutorial='todos-link']";
      case "click-notes":
        return "[data-tutorial='notes-link']";
      case "create-category":
        // Check if dialog is open (input exists) - prioritize input
        const inputExists = document.querySelector("[data-tutorial='category-input']");
        return inputExists ? "[data-tutorial='category-input']" : "[data-tutorial='add-category']";
      case "create-todo":
        return "[data-tutorial='todo-form']";
      case "create-note":
        return "[data-tutorial='add-note']";
      case "write-note":
        return "[data-tutorial='note-editor']";
      case "convert-note":
        return "[data-tutorial='convert-note']";
      default:
        return null;
    }
  };

  // Add highlight effect to target elements - computed dynamically
  useEffect(() => {
    if (currentStep === "welcome" || currentStep === "complete") return;

    let currentHighlighted: Element | null = null;

    const interval = setInterval(() => {
      // Re-compute target each time to handle dynamic DOM (e.g., dialogs opening)
      const target = getHighlightTarget();
      if (!target) return;

      const element = document.querySelector(target);
      
      // Remove highlight from previous element if it changed
      if (currentHighlighted && currentHighlighted !== element) {
        currentHighlighted.classList.remove("tutorial-highlight");
      }
      
      if (element) {
        element.classList.add("tutorial-highlight");
        currentHighlighted = element;
      }
    }, 100);

    return () => {
      clearInterval(interval);
      if (currentHighlighted) {
        currentHighlighted.classList.remove("tutorial-highlight");
      }
      // Also clean up any lingering highlights
      document.querySelectorAll(".tutorial-highlight").forEach(el => {
        el.classList.remove("tutorial-highlight");
      });
    };
  }, [currentStep]);

  // Welcome and Complete screens as modals
  if (currentStep === "welcome" || currentStep === "complete") {
    return (
      <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
        <Card className="w-full max-w-md animate-fade-up shadow-card">
          <CardHeader className="text-center relative">
            {isReplay && currentStep === "welcome" && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-4"
                onClick={handleSkip}
              >
                <X className="w-4 h-4" />
              </Button>
            )}
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">{stepInfo.title}</CardTitle>
            <CardDescription>{stepInfo.description}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {currentStep === "welcome" ? (
              <>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    ToDos erstellen und organisieren
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    Notizen schreiben und verwalten
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    KI-gestützte Konvertierung nutzen
                  </p>
                </div>

                <Button className="w-full" onClick={handleStart}>
                  Tutorial starten
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                {isReplay && (
                  <Button variant="ghost" className="w-full" onClick={handleSkip}>
                    Überspringen
                  </Button>
                )}
              </>
            ) : (
              <>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    Kategorie & ToDo erstellt
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    Notiz erstellt
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    KI-Konvertierung kennengelernt
                  </p>
                </div>

                <div className="bg-secondary/50 rounded-lg p-4 border border-border">
                  <p className="text-sm text-muted-foreground">
                    <strong>Tipp:</strong> Du kannst auch ToDos in Notizen umwandeln! 
                    Klicke dazu auf das Menü (⋮) bei einer Kategorie.
                  </p>
                </div>

                <Button className="w-full" onClick={handleComplete}>
                  Los geht's! 🚀
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Floating tooltip for interactive steps
  return (
    <>
      {/* Semi-transparent overlay that allows clicks through */}
      <div className="fixed inset-0 z-[90] pointer-events-none" />
      
      {/* Floating instruction card */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] animate-fade-up">
        <Card className="shadow-card border-primary/20 bg-card/95 backdrop-blur-sm">
          <CardContent className="p-4 flex items-center gap-4">
            {/* Progress indicator */}
            <div className="flex gap-1">
              {STEPS.slice(1, -1).map((step, i) => (
                <div
                  key={step.key}
                  className={cn(
                    "w-2 h-2 rounded-full transition-colors",
                    i < currentStepIndex - 1
                      ? "bg-primary"
                      : i === currentStepIndex - 1
                      ? "bg-primary animate-pulse"
                      : "bg-muted"
                  )}
                />
              ))}
            </div>

            <div className="flex-1">
              <p className="font-medium text-foreground text-sm">{stepInfo.title}</p>
              <p className="text-xs text-muted-foreground">{stepInfo.description}</p>
            </div>

            {currentStep === "convert-note" && (
              <Button size="sm" variant="ghost" onClick={handleSkipConversion}>
                Überspringen
              </Button>
            )}

            <Button size="sm" variant="ghost" onClick={handleSkip}>
              <X className="w-4 h-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Add global styles for highlighting */}
      <style>{`
        .tutorial-highlight {
          position: relative;
          z-index: 95;
          animation: tutorial-pulse 2s ease-in-out infinite;
          box-shadow: 0 0 0 4px hsl(var(--primary) / 0.3), 0 0 20px hsl(var(--primary) / 0.2);
          border-radius: 8px;
        }
        
        @keyframes tutorial-pulse {
          0%, 100% {
            box-shadow: 0 0 0 4px hsl(var(--primary) / 0.3), 0 0 20px hsl(var(--primary) / 0.2);
          }
          50% {
            box-shadow: 0 0 0 8px hsl(var(--primary) / 0.2), 0 0 30px hsl(var(--primary) / 0.3);
          }
        }
      `}</style>
    </>
  );
};

export default OnboardingTutorial;
