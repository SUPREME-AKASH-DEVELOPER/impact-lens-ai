import { Zap } from "lucide-react";

const Header = () => (
  <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
    <div className="container max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <div className="p-1.5 rounded-lg bg-primary/10">
          <Zap className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-base leading-tight">
            Impact<span className="text-gradient-primary">Lens</span> AI
          </h1>
          <p className="text-[10px] text-muted-foreground font-body">
            Policy Impact Intelligence for India
          </p>
        </div>
      </div>
      <span className="text-[10px] px-2 py-1 rounded-full border border-border text-muted-foreground font-display">
        v1.0
      </span>
    </div>
  </header>
);

export default Header;
