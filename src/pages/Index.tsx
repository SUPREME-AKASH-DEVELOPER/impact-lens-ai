import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import RoleSelector, { type UserRole } from "@/components/RoleSelector";
import NewsInput from "@/components/NewsInput";
import ResultsDashboard, { type AnalysisResult } from "@/components/ResultsDashboard";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Zap, Shield, BarChart3, Globe } from "lucide-react";

const features = [
  { icon: Zap, title: "AI-Powered Analysis", desc: "Deep policy & economic insights" },
  { icon: Shield, title: "Role-Based Impact", desc: "Personalized to your situation" },
  { icon: BarChart3, title: "Risk Assessment", desc: "Short & long-term effects" },
  { icon: Globe, title: "India-Focused", desc: "Tailored for Indian context" },
];

const Index = () => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalyze = async (newsText: string) => {
    if (!role) {
      toast({ title: "Select a role first", description: "Choose your role to get personalized insights.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-news", {
        body: { newsText, userRole: role },
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      setResult(data as AnalysisResult);
    } catch (err: any) {
      toast({
        title: "Analysis failed",
        description: err.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      
      <main className="container max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Transform News into{" "}
            <span className="text-gradient-primary">Actionable Intelligence</span>
          </h2>
          <p className="text-muted-foreground font-body text-sm max-w-xl mx-auto">
            Understand how policies, budgets, and economic changes impact you personally.
            Powered by AI, built for India.
          </p>
        </motion.div>

        {/* Feature chips */}
        {!result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-card/60 border border-border">
                <f.icon className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <p className="text-xs font-display font-medium">{f.title}</p>
                  <p className="text-[10px] text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Role Selector */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <RoleSelector selected={role} onSelect={setRole} />
        </motion.div>

        {/* News Input */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-xl p-5"
        >
          <NewsInput onSubmit={handleAnalyze} isLoading={isLoading} />
        </motion.div>

        {/* Results */}
        <AnimatePresence>
          {result && role && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ResultsDashboard result={result} role={role} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-border py-4 mt-12">
        <p className="text-center text-[10px] text-muted-foreground font-body">
          © 2026 ImpactLens AI · Policy Impact Intelligence for India
        </p>
      </footer>
    </div>
  );
};

export default Index;
