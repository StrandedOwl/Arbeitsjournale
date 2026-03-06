import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">Notizen App</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center space-y-8 max-w-md">
          {/* 404 Number */}
          <div className="relative">
            <h1 className="text-[120px] sm:text-[180px] font-bold text-primary/10 leading-none select-none">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-semibold text-foreground mb-2">
                  Seite nicht gefunden
                </p>
                <p className="text-muted-foreground">
                  Die gesuchte Seite existiert nicht oder wurde verschoben.
                </p>
              </div>
            </div>
          </div>

          {/* Attempted Path */}
          <div className="bg-muted/50 rounded-lg px-4 py-3 border border-border/50">
            <p className="text-sm text-muted-foreground">
              Angefragte URL: <code className="text-foreground font-mono">{location.pathname}</code>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild variant="default" size="lg" className="gap-2">
              <Link to="/">
                <Home className="h-4 w-4" />
                Zur Startseite
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2" onClick={() => window.history.back()}>
              <button type="button" onClick={() => window.history.back()}>
                <ArrowLeft className="h-4 w-4" />
                Zurück
              </button>
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-border/40">
        <div className="container text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Notizen App. Alle Rechte vorbehalten.
        </div>
      </footer>
    </div>
  );
};

export default NotFound;
