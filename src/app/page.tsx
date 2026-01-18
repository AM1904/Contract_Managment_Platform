"use client";

import { PageTransition } from "@/components/ui/PageTransition";
import { motion, Variants } from "framer-motion";
import { useState, useEffect } from "react";
import { useContracts } from "@/hooks/useContracts";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { FilterTabs, FilterType } from "@/components/dashboard/FilterTabs";
import { ContractTable } from "@/components/contracts/ContractTable";
import { FileText, CheckCircle, Clock, XCircle, Trash2 } from "lucide-react";
import { Contract } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/AlertDialog";

export default function DashboardPage() {
  const { contracts, clearAllContracts } = useContracts();
  const [filter, setFilter] = useState<FilterType>('all');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
      return null;
  }

  const totalContracts = contracts.length;
  const signedContracts = contracts.filter(c => c.status === 'signed' || c.status === 'locked').length;
  const pendingContracts = contracts.filter(c => ['created', 'approved', 'sent'].includes(c.status)).length;
  const revokedContracts = contracts.filter(c => c.status === 'revoked').length;

  const getFilteredContracts = (): Contract[] => {
    switch (filter) {
        case 'active':
            return contracts.filter(c => ['created', 'approved', 'sent'].includes(c.status));
        case 'pending':
            return contracts.filter(c => ['created', 'approved', 'sent'].includes(c.status));
        case 'signed':
            return contracts.filter(c => ['signed', 'locked'].includes(c.status));
        case 'revoked':
            return contracts.filter(c => c.status === 'revoked');
        default:
            return contracts;
    }
  };

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
        opacity: 1, 
        y: 0, 
        transition: { 
            type: "spring", 
            stiffness: 300, 
            damping: 24 
        } 
    }
  };

  return (
    <PageTransition className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Manage and track all your contracts.</p>
        </div>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={item}>
            <StatsCard
                title="Total"
                value={totalContracts}
                icon={FileText}
                description=""
            />
        </motion.div>
        <motion.div variants={item}>
            <StatsCard
                title="Completed"
                value={signedContracts}
                icon={CheckCircle}
                description=""
            />
        </motion.div>
        <motion.div variants={item}>
            <StatsCard
                title="Pending"
                value={pendingContracts}
                icon={Clock}
                description=""
            />
        </motion.div>
        <motion.div variants={item}>
            <StatsCard
                title="Revoked"
                value={revokedContracts}
                icon={XCircle}
                description=""
            />
        </motion.div>
      </motion.div>

      <div className="space-y-4 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-1">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">Recent Contracts</h2>
            <FilterTabs currentFilter={filter} onFilterChange={setFilter} />
        </div>
        
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
        >
            <ContractTable contracts={getFilteredContracts()} />
        </motion.div>
      </div>
    </PageTransition>
  );
}
