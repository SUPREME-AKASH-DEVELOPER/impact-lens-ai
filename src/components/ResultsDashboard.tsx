import { motion } from "framer-motion";
import {
  FileText, Target, Clock, AlertTriangle, CheckCircle2,
  TrendingUp, TrendingDown, ArrowRight
} from "lucide-react";

export interface AnalysisResult {
  summary: string;
  personalizedImpact: string;
  shortTermEffects: string;
  longTermEffects: string;
  risks: string[];
  opportunities: string[];
  actionableSteps: string[];
}

interface ResultsDashboardProps {
  result: AnalysisResult;
  role: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" }
  }),
};

const Section = ({ icon: Icon, title, children, index, color }: {
  icon: React.ElementType; title: string; children: React.ReactNode; index: number; color: string;
}) => (
  <motion.div
    custom={index}
    variants={cardVariants}
    initial="hidden"
    animate="visible"
    className="bg-card border border-border rounded-xl p-5 shadow-card hover:border-primary/30 transition-colors"
  >
    <div className="flex items-center gap-2.5 mb-3">
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon className="w-4 h-4" />
      </div>
      <h3 className="font-display font-semibold text-sm">{title}</h3>
    </div>
    <div className="text-sm text-muted-foreground leading-relaxed font-body">
      {children}
    </div>
  </motion.div>
);

const ResultsDashboard = ({ result, role }: ResultsDashboardProps) => {
  return (
    <div className="space-y-4">
      <h2 className="font-display text-lg font-semibold flex items-center gap-2">
        <span className="text-gradient-primary">Analysis Complete</span>
        <span className="text-xs px-2 py-0.5 bg-accent rounded-full text-accent-foreground font-medium capitalize">
          {role}
        </span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Section icon={FileText} title="Summary" index={0} color="bg-primary/10 text-primary">
          <p>{result.summary}</p>
        </Section>

        <Section icon={Target} title="Personalized Impact" index={1} color="bg-secondary/10 text-secondary">
          <p>{result.personalizedImpact}</p>
        </Section>

        <Section icon={Clock} title="Short-term Effects" index={2} color="bg-info/10 text-info">
          <p>{result.shortTermEffects}</p>
        </Section>

        <Section icon={TrendingUp} title="Long-term Effects" index={3} color="bg-success/10 text-success">
          <p>{result.longTermEffects}</p>
        </Section>

        <Section icon={AlertTriangle} title="Risks" index={4} color="bg-destructive/10 text-destructive">
          <ul className="space-y-1.5">
            {result.risks.map((r, i) => (
              <li key={i} className="flex items-start gap-2">
                <TrendingDown className="w-3.5 h-3.5 mt-0.5 text-destructive shrink-0" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section icon={TrendingUp} title="Opportunities" index={5} color="bg-success/10 text-success">
          <ul className="space-y-1.5">
            {result.opportunities.map((o, i) => (
              <li key={i} className="flex items-start gap-2">
                <TrendingUp className="w-3.5 h-3.5 mt-0.5 text-success shrink-0" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section icon={CheckCircle2} title="Actionable Next Steps" index={6} color="bg-primary/10 text-primary">
        <ol className="space-y-2">
          {result.actionableSteps.map((step, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/20 text-primary text-xs font-semibold shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span>{step}</span>
              <ArrowRight className="w-3.5 h-3.5 mt-0.5 text-primary shrink-0 ml-auto hidden sm:block" />
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
};

export default ResultsDashboard;
