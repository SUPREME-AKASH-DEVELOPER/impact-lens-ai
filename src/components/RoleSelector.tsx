import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Building2, Rocket, TrendingUp } from "lucide-react";

const roles = [
  { id: "student", label: "Student", icon: GraduationCap, desc: "Academic & career impact" },
  { id: "salaried", label: "Salaried Employee", icon: Briefcase, desc: "Tax, salary & job impact" },
  { id: "msme", label: "MSME Owner", icon: Building2, desc: "Business & compliance impact" },
  { id: "startup", label: "Startup Founder", icon: Rocket, desc: "Funding & regulation impact" },
  { id: "investor", label: "Investor", icon: TrendingUp, desc: "Market & portfolio impact" },
] as const;

export type UserRole = (typeof roles)[number]["id"];

interface RoleSelectorProps {
  selected: UserRole | null;
  onSelect: (role: UserRole) => void;
}

const RoleSelector = ({ selected, onSelect }: RoleSelectorProps) => {
  return (
    <div className="space-y-3">
      <h3 className="font-display text-sm font-medium text-muted-foreground uppercase tracking-wider">
        Select Your Role
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {roles.map((role) => {
          const Icon = role.icon;
          const isSelected = selected === role.id;
          return (
            <motion.button
              key={role.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(role.id)}
              className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 ${
                isSelected
                  ? "border-primary bg-accent shadow-glow"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <Icon className={`w-6 h-6 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-sm font-display font-medium ${isSelected ? "text-foreground" : "text-muted-foreground"}`}>
                {role.label}
              </span>
              <span className="text-[10px] text-muted-foreground leading-tight text-center">
                {role.desc}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default RoleSelector;
