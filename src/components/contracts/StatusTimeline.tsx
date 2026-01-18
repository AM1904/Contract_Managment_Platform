import { ContractStatus } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { Check, Circle, Clock, FileCheck, FileLock, XCircle } from "lucide-react";
import { motion } from "framer-motion";

interface StatusTimelineProps {
  status: ContractStatus;
}

export function StatusTimeline({ status }: StatusTimelineProps) {
  const steps: { status: ContractStatus; label: string; icon: React.ReactNode }[] = [
    { status: "created", label: "Drafted", icon: <Circle className="h-4 w-4" /> },
    { status: "approved", label: "Approved", icon: <Check className="h-4 w-4" /> },
    { status: "sent", label: "Sent", icon: <Clock className="h-4 w-4" /> },
    { status: "signed", label: "Signed", icon: <FileCheck className="h-4 w-4" /> },
    { status: "locked", label: "Locked", icon: <FileLock className="h-4 w-4" /> },
  ];

  if (status === "revoked") {
    return (
      <div className="w-full py-4">
        <Badge className="bg-[#5D4A41] text-white hover:bg-[#48382F] text-sm px-3 py-1 flex gap-2 w-fit">
            <XCircle className="h-4 w-4" />
            Contract Revoked
        </Badge>
      </div>
    );
  }

  const currentIdx = steps.findIndex((s) => s.status === status);

  return (
    <div className="w-full overflow-x-auto pb-4 -mb-4 no-scrollbar">
      <div className="relative flex items-center justify-between min-w-[320px] py-6 px-1">
        {/* Background Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-muted -z-10"></div>
        
        {/* Active Progress Line (Animated) */}
        <motion.div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-primary -z-10"
            initial={{ width: 0 }}
            animate={{ width: `${(currentIdx / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }} 
        />

        {steps.map((step, idx) => {
            const isCompleted = idx <= currentIdx;
            const isCurrent = idx === currentIdx;

            return (
            <div key={step.status} className="flex flex-col items-center gap-2 bg-card px-2 z-10">
                <motion.div
                initial={false}
                animate={{
                    scale: isCompleted ? 1.1 : 1,
                    borderColor: isCompleted ? "var(--primary)" : "var(--border)", 
                    backgroundColor: isCompleted ? "var(--primary)" : "var(--muted)",
                    color: isCompleted ? "var(--primary-foreground)" : "var(--muted-foreground)",
                }}
                transition={{ duration: 0.3 }}
                className={cn(
                    "h-8 w-8 rounded-full flex items-center justify-center border-2",
                    isCompleted
                    ? "bg-primary border-primary text-primary-foreground"
                    : "bg-muted border-muted-foreground text-muted-foreground"
                )}
                >
                {step.icon}
                </motion.div>
                <motion.span
                initial={false}
                animate={{
                    color: isCurrent ? "var(--primary)" : "var(--muted-foreground)",
                    fontWeight: isCurrent ? 600 : 500,
                }}
                className="text-xs transition-colors whitespace-nowrap"
                >
                {step.label}
                </motion.span>
            </div>
            );
        })}
      </div>
    </div>
  );
}
