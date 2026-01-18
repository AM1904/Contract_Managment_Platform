import { Contract, ContractStatus } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { useContracts } from "@/hooks/useContracts";
import { Check, Send, PenTool, Lock, XCircle, MoreHorizontal, Eye } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface LifecycleActionsProps {
  contract: Contract;
  variant?: 'buttons' | 'dropdown';
}

export function LifecycleActions({ contract, variant = 'buttons' }: LifecycleActionsProps) {
  const { updateContractStatus } = useContracts();
  const router = useRouter();

  const handleStatusChange = (newStatus: ContractStatus) => {
    updateContractStatus(contract.id, newStatus);
  };

  // Revoke Logic: Only allowed if status is 'created' OR 'signed'
  const canRevoke = contract.status === 'created' || contract.status === 'signed';

  if (contract.status === "revoked") {
    if (variant === 'dropdown') return null; 
    return null; 
  }

  // --- Dropdown Variant (For Table) ---
  if (variant === 'dropdown') {
      return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => router.push(`/contracts/${contract.id}`)}>
                    <Eye className="mr-2 h-4 w-4" /> View Details
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                
                {contract.status === "created" && (
                    <DropdownMenuItem onClick={() => handleStatusChange("approved")}>
                        <Check className="mr-2 h-4 w-4" /> Approve
                    </DropdownMenuItem>
                )}
                {contract.status === "approved" && (
                    <DropdownMenuItem onClick={() => handleStatusChange("sent")}>
                        <Send className="mr-2 h-4 w-4" /> Mark Sent
                    </DropdownMenuItem>
                )}
                {contract.status === "sent" && (
                    <DropdownMenuItem onClick={() => handleStatusChange("signed")}>
                        <PenTool className="mr-2 h-4 w-4" /> Mark Signed
                    </DropdownMenuItem>
                )}
                {contract.status === "signed" && (
                    <DropdownMenuItem onClick={() => handleStatusChange("locked")}>
                        <Lock className="mr-2 h-4 w-4" /> Lock
                    </DropdownMenuItem>
                )}
                
                {canRevoke && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                            onClick={() => handleStatusChange("revoked")}
                            className="text-destructive focus:text-destructive"
                        >
                            <XCircle className="mr-2 h-4 w-4" /> Revoke
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
      );
  }

  // --- Buttons Variant (For Details Page) ---
  if (contract.status === "locked") {
    return (
        <div className="text-sm text-muted-foreground italic flex items-center gap-2">
            <Lock className="h-4 w-4" />
            This contract is locked and cannot be modified.
        </div>
    );
  }

  // Wrap buttons in AnimatePresence for smooth swap
  return (
    <div className="flex items-center gap-2 flex-wrap min-h-[40px]">
      <AnimatePresence mode="popLayout" initial={false}>
        {contract.status === "created" && (
          <motion.div
            key="approve-btn"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0 } }} // Instant exit
            transition={{ duration: 0.15 }} // Snappy enter
            layout
          >
            <Button onClick={() => handleStatusChange("approved")} className="bg-emerald-700 hover:bg-emerald-800 text-white shadow-md transition-none">
              <Check className="h-4 w-4 mr-2" />
              Approve
            </Button>
          </motion.div>
        )}

        {contract.status === "approved" && (
          <motion.div
            key="send-btn"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0 } }}
            transition={{ duration: 0.15 }}
            layout
          >
            <Button onClick={() => handleStatusChange("sent")} className="bg-blue-700 hover:bg-blue-800 text-white shadow-md transition-none">
                <Send className="h-4 w-4 mr-2" />
                Mark as Sent
            </Button>
          </motion.div>
        )}

        {contract.status === "sent" && (
          <motion.div
            key="sign-btn"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0 } }}
            transition={{ duration: 0.15 }}
            layout
          >
            <Button onClick={() => handleStatusChange("signed")} className="bg-purple-700 hover:bg-purple-800 text-white shadow-md transition-none">
                <PenTool className="h-4 w-4 mr-2" />
                Mark as Signed
            </Button>
          </motion.div>
        )}

        {contract.status === "signed" && (
          <motion.div
            key="lock-btn"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0 } }}
            transition={{ duration: 0.15 }}
            layout
          >
            <Button onClick={() => handleStatusChange("locked")} variant="secondary" className="shadow-md transition-none">
                <Lock className="h-4 w-4 mr-2" />
                Lock Contract
            </Button>
          </motion.div>
        )}

        {/* Revoke Option */}
        {canRevoke && (
          <motion.div
            key="revoke-btn"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0 } }}
            className="ml-auto"
          >
            <Button onClick={() => handleStatusChange("revoked")} variant="destructive" size="sm" className="shadow-sm transition-none">
                <XCircle className="h-4 w-4 mr-2" />
                Revoke
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
