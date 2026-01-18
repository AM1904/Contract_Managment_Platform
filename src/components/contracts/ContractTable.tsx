import React, { memo } from "react";
import { Contract } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ChevronDown, FileText, Check, Send, PenTool, Lock, Eye, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useContracts } from "@/contexts/ContractsContext"; // Import from Context, NOT hooks
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/DropdownMenu";

// --- Actions Component (Extracted & Optimized) ---
const TableActions = memo(({ contract }: { contract: Contract }) => {
    const { updateContractStatus } = useContracts();
    const router = useRouter();
    const status = contract.status;

    const handleStatusChange = (newStatus: any) => {
        // Optimistic / Instant trigger
        updateContractStatus(contract.id, newStatus);
    };

    const handleView = () => {
        router.push(`/contracts/${contract.id}`);
    };

    const canRevoke = status === 'created' || status === 'sent';
    
    let PrimaryAction = null;
    let primaryActionLabel = "";
    let primaryActionIcon = null;
    let primaryActionColor = "";

    switch (status) {
        case 'created':
            PrimaryAction = () => handleStatusChange('approved');
            primaryActionLabel = "Approve";
            primaryActionIcon = <Check className="h-3.5 w-3.5 mr-2" />;
            primaryActionColor = "bg-emerald-600 hover:bg-emerald-700 text-white border-transparent";
            break;
        case 'approved':
            PrimaryAction = () => handleStatusChange('sent');
            primaryActionLabel = "Send";
            primaryActionIcon = <Send className="h-3.5 w-3.5 mr-2" />;
            primaryActionColor = "bg-blue-600 hover:bg-blue-700 text-white border-transparent";
            break;
        case 'sent':
            PrimaryAction = () => handleStatusChange('signed');
            primaryActionLabel = "Sign";
            primaryActionIcon = <PenTool className="h-3.5 w-3.5 mr-2" />;
            primaryActionColor = "bg-purple-600 hover:bg-purple-700 text-white border-transparent";
            break;
        case 'signed':
            PrimaryAction = () => handleStatusChange('locked');
            primaryActionLabel = "Lock";
            primaryActionIcon = <Lock className="h-3.5 w-3.5 mr-2" />;
            primaryActionColor = "bg-primary text-primary-foreground hover:bg-primary/90 border-transparent";
            break;
        default:
            break;
    }

    if (status === 'locked' || status === 'revoked') {
        return (
            <Button 
                variant="outline" 
                size="sm" 
                className="h-8 text-xs font-medium border-input hover:bg-accent hover:text-accent-foreground"
                onClick={handleView}
            >
                <Eye className="h-3.5 w-3.5 mr-2" />
                View
            </Button>
        );
    }

    return (
        <div className="flex items-center rounded-md shadow-sm">
            <Button
                size="sm"
                className={cn(
                    "h-8 rounded-r-none px-3 text-xs font-medium focus-visible:z-10 transition-none", // Removed transition for snap feel
                    primaryActionColor
                )}
                onClick={PrimaryAction || handleView}
            >
                {primaryActionIcon}
                {primaryActionLabel}
            </Button>

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        size="sm"
                        className={cn(
                            "h-8 rounded-l-none px-2 border-l focus-visible:z-10 transition-none",
                            primaryActionColor,
                            "border-white/20 hover:bg-white/10" 
                        )}
                    >
                        <ChevronDown className="h-3.5 w-3.5" />
                        <span className="sr-only">Open actions</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[160px]">
                    <DropdownMenuItem onClick={handleView}>
                        <Eye className="mr-2 h-4 w-4" />
                        View
                    </DropdownMenuItem>
                    
                    {canRevoke && (
                        <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                                onClick={() => handleStatusChange('revoked')}
                                className="text-destructive focus:text-destructive"
                            >
                                <XCircle className="mr-2 h-4 w-4" />
                                Revoke
                            </DropdownMenuItem>
                        </>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
});
TableActions.displayName = "TableActions";

// --- Contract Row Component (Memoized) ---
const ContractRow = memo(({ contract }: { contract: Contract }) => {
    // Helper for status colors
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'signed':
            case 'locked':
                return "bg-[#866e63] text-white hover:bg-[#866e63]/90"; 
            case 'revoked':
                return "bg-[#5d4a41] text-white hover:bg-[#5d4a41]/90";
            default:
                return "bg-[#9b8074] text-white hover:bg-[#9b8074]/90";
        }
    };

    return (
        <tr className="border-b transition-colors hover:bg-muted/30 group">
            <td className="p-4 align-middle font-medium">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-secondary/50 flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        <FileText className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{contract.name}</span>
                </div>
            </td>
            <td className="p-4 align-middle">
                <Badge className={cn("rounded-md font-medium px-2.5 py-0.5 text-xs capitalize shadow-none border-0", getStatusColor(contract.status))}>
                    {contract.status}
                </Badge>
            </td>
            <td className="p-4 align-middle text-muted-foreground text-sm">{contract.blueprintName}</td>
            <td className="p-4 align-middle text-muted-foreground text-sm">
                {new Date(contract.createdAt).toLocaleDateString()}
            </td>
            <td className="p-4 align-middle text-right">
                <div className="flex justify-end">
                    <TableActions contract={contract} />
                </div>
            </td>
        </tr>
    );
}, (prevProps, nextProps) => {
    // Custom comparison function for memo
    return (
        prevProps.contract.id === nextProps.contract.id &&
        prevProps.contract.status === nextProps.contract.status &&
        prevProps.contract.updatedAt === nextProps.contract.updatedAt
    );
});
ContractRow.displayName = "ContractRow";

interface ContractTableProps {
  contracts: Contract[];
}

export function ContractTable({ contracts }: ContractTableProps) {
  if (contracts.length === 0) {
    return (
      <div className="text-center py-16 border rounded-xl bg-muted/5 border-dashed">
        <p className="text-sm text-muted-foreground">No contracts found.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card overflow-hidden">
      <div className="relative w-full overflow-x-auto">
        <table className="w-full caption-bottom text-sm text-left">
          <thead className="[&_tr]:border-b bg-muted/30">
            <tr className="border-b transition-colors data-[state=selected]:bg-muted">
              <th className="h-10 px-4 align-middle font-medium text-muted-foreground text-xs uppercase tracking-wider">Name</th>
              <th className="h-10 px-4 align-middle font-medium text-muted-foreground text-xs uppercase tracking-wider">Status</th>
              <th className="h-10 px-4 align-middle font-medium text-muted-foreground text-xs uppercase tracking-wider">Template</th>
              <th className="h-10 px-4 align-middle font-medium text-muted-foreground text-xs uppercase tracking-wider">Date</th>
              <th className="h-10 px-4 align-middle font-medium text-muted-foreground text-xs uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {contracts.map((contract) => (
              <ContractRow key={contract.id} contract={contract} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
