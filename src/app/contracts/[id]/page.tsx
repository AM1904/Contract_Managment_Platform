"use client";

import { use, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useContracts } from "@/hooks/useContracts";
import { useBlueprints } from "@/hooks/useBlueprints";
import { StatusTimeline } from "@/components/contracts/StatusTimeline";
import { LifecycleActions } from "@/components/contracts/LifecycleActions";
import { ContractForm } from "@/components/contracts/ContractForm";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, History } from "lucide-react";
import Link from "next/link";

export default function ContractPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const { getContractById } = useContracts();
  const { getBlueprintById } = useBlueprints();
  
  // Need to handle client-side hydration for localStorage
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!isLoaded) return <div className="p-8 text-center">Loading...</div>;

  const contract = getContractById(id);

  if (!contract) {
    return (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
            <h1 className="text-2xl font-bold">Contract Not Found</h1>
            <Link href="/">
                <Button>Return to Dashboard</Button>
            </Link>
        </div>
    );
  }

  const blueprint = getBlueprintById(contract.blueprintId);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/">
            <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
            </Button>
        </Link>
        <div>
            <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-primary">{contract.name}</h1>
                <Badge variant={contract.status === 'revoked' ? 'destructive' : 'secondary'} className="uppercase text-[10px] tracking-wider">
                    {contract.status}
                </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
                Created on {new Date(contract.createdAt).toLocaleDateString()}
            </p>
        </div>
      </div>

      <Card className="p-6">
        <StatusTimeline status={contract.status} />
        <div className="mt-8 border-t pt-6">
            <LifecycleActions contract={contract} />
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Contract Details</CardTitle>
                </CardHeader>
                <CardContent>
                    {blueprint ? (
                        <ContractForm 
                            fields={blueprint.fields} 
                            onSubmit={() => {}} 
                            defaultValues={contract.fieldValues}
                            readOnly={true}
                        />
                    ) : (
                        <div className="text-destructive">Original blueprint not found. Data may be incomplete.</div>
                    )}
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <History className="h-4 w-4" />
                        History
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative border-l border-muted pl-6 space-y-6">
                        {contract.statusHistory.slice().reverse().map((history, idx) => (
                            <div key={idx} className="relative">
                                <div className="absolute -left-[29px] top-1 h-3 w-3 rounded-full border-2 border-background bg-muted-foreground/30" />
                                <p className="text-sm font-medium capitalize">{history.status}</p>
                                <p className="text-xs text-muted-foreground">{new Date(history.timestamp).toLocaleString()}</p>
                                {history.note && <p className="text-xs mt-1 italic text-muted-foreground">"{history.note}"</p>}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
