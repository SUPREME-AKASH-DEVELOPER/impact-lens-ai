import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Link, FileText, Sparkles, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const sampleTopics = [
  "Union Budget 2025: Key Highlights",
  "RBI Monetary Policy: Rate Decision",
  "New Labour Codes Implementation",
  "Startup India Tax Exemptions Extended",
  "GST Council: Rate Revisions",
];

interface NewsInputProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

const NewsInput = ({ onSubmit, isLoading }: NewsInputProps) => {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"text" | "url">("text");

  const handleSubmit = () => {
    if (!input.trim()) return;
    onSubmit(input.trim());
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setMode("text")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-display transition-colors ${
            mode === "text" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <FileText className="w-3.5 h-3.5" /> Paste Text
        </button>
        <button
          onClick={() => setMode("url")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-display transition-colors ${
            mode === "url" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Link className="w-3.5 h-3.5" /> Paste URL
        </button>
      </div>

      <Textarea
        placeholder={mode === "text" ? "Paste a news article or describe a policy change..." : "Paste a news article URL..."}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="min-h-[120px] bg-muted/50 border-border font-body text-sm resize-none focus:border-primary"
      />

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <Button
          onClick={handleSubmit}
          disabled={!input.trim() || isLoading}
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-display shadow-glow"
        >
          {isLoading ? (
            <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...</>
          ) : (
            <><Sparkles className="w-4 h-4 mr-2" /> Analyze Impact</>
          )}
        </Button>

        <div className="flex flex-wrap gap-2">
          {sampleTopics.map((topic) => (
            <motion.button
              key={topic}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setInput(topic); setMode("text"); }}
              className="text-xs px-2.5 py-1 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors font-body"
            >
              {topic}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsInput;
