import { Check, FileText, ArrowLeftRight } from "lucide-react";

const PreviewCards = () => {
  return (
    <div className="relative flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
      {/* Note Card */}
      <div className="relative w-64 animate-float">
        <div className="bg-note rounded-xl p-5 shadow-card border border-border/50">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-4 h-4 text-accent" />
            <span className="text-xs font-medium text-muted-foreground">Notiz</span>
          </div>
          <h4 className="font-semibold text-foreground mb-2">Meeting Ideen</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Neue Features für Q2 besprechen. Design-Review am Freitag nicht vergessen.
          </p>
        </div>
      </div>

      {/* Conversion Arrow */}
      <div className="flex items-center justify-center p-3 rounded-full bg-card shadow-soft border border-border/50">
        <ArrowLeftRight className="w-5 h-5 text-primary" />
      </div>

      {/* Todo Card */}
      <div className="relative w-64 animate-float-delayed">
        <div className="bg-todo rounded-xl p-5 shadow-card border border-border/50">
          <div className="flex items-center gap-2 mb-3">
            <Check className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">ToDo</span>
          </div>
          <ul className="space-y-2.5">
            <li className="flex items-center gap-3">
              <div className="w-4 h-4 rounded border-2 border-primary bg-primary flex items-center justify-center">
                <Check className="w-3 h-3 text-primary-foreground" />
              </div>
              <span className="text-sm text-muted-foreground line-through">Design fertigstellen</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-4 h-4 rounded border-2 border-border" />
              <span className="text-sm text-foreground">Code Review</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-4 h-4 rounded border-2 border-border" />
              <span className="text-sm text-foreground">Deploy auf Staging</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PreviewCards;
