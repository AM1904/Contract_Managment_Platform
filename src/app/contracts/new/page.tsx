"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useBlueprints } from "@/hooks/useBlueprints";
import { useContracts } from "@/hooks/useContracts";
import { ContractForm } from "@/components/contracts/ContractForm";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { 
    Sheet, 
    SheetContent, 
    SheetDescription, 
    SheetHeader, 
    SheetTitle, 
    SheetTrigger 
} from "@/components/ui/Sheet";
import { DndContext, useDraggable, useDroppable, DragEndEvent } from "@dnd-kit/core";
import { Plus, FileText, LayoutTemplate, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Draggable Blueprint Card
function DraggableBlueprint({ blueprint, onSelect }: { blueprint: any, onSelect: () => void }) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: blueprint.id,
        data: { blueprint }
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    } : undefined;

    return (
        <div 
            ref={setNodeRef} 
            style={style} 
            {...listeners} 
            {...attributes}
            onClick={onSelect}
            className="cursor-grab active:cursor-grabbing group flex items-center p-3 rounded-lg border border-border bg-card hover:border-primary/50 transition-all hover:shadow-sm"
        >
            <div className="h-10 w-10 rounded-md bg-secondary/50 flex items-center justify-center mr-3 group-hover:bg-primary/10 transition-colors">
                <FileText className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{blueprint.name}</p>
                <p className="text-xs text-muted-foreground">{blueprint.fields.length} fields</p>
            </div>
        </div>
    );
}

// Droppable Main Area
function DroppableArea({ children, onDrop }: { children: React.ReactNode, onDrop: boolean }) {
    const { setNodeRef, isOver } = useDroppable({
        id: 'main-area',
    });

    return (
        <div 
            ref={setNodeRef}
            className={cn(
                "flex-1 min-h-[500px] rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center relative overflow-hidden",
                isOver ? "border-primary bg-primary/5" : "border-muted-foreground/20 bg-muted/5",
                children ? "border-none bg-background p-0 block" : ""
            )}
        >
            {children}
            {!children && (
                 <div className="text-center p-8 pointer-events-none">
                    <div className="h-16 w-16 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-4">
                        <LayoutTemplate className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">Select a Blueprint</h3>
                    <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                        Open the sidebar to select or drag & drop a blueprint to start drafting.
                    </p>
                </div>
            )}
        </div>
    );
}

export default function NewContractPage() {
  const router = useRouter();
  const { blueprints } = useBlueprints();
  const { createContract } = useContracts();
  
  const [selectedBlueprint, setSelectedBlueprint] = useState<any>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleContractSubmit = (data: Record<string, string | boolean>) => {
    if (!selectedBlueprint) return;

    const newContract = createContract({
      name: `${selectedBlueprint.name} - ${new Date().toLocaleDateString()}`,
      blueprintId: selectedBlueprint.id,
      blueprintName: selectedBlueprint.name,
      fieldValues: data,
    });

    router.push(`/contracts/${newContract.id}`);
  };

  const handleDragEnd = (event: DragEndEvent) => {
      const { active, over } = event;
      
      if (over && over.id === 'main-area') {
         const blueprint = blueprints.find(b => b.id === active.id);
         if (blueprint) {
             setSelectedBlueprint(blueprint);
             setIsSheetOpen(false); // Close sidebar on drop
         }
      }
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
        <div className="h-full flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">New Contract</h1>
                    <p className="text-sm text-muted-foreground">Draft a new contract from a verified blueprint.</p>
                </div>
                
                {!selectedBlueprint && (
                    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                        <SheetTrigger asChild>
                            <Button className="gap-2 shadow-lg hover:shadow-xl transition-all">
                                <Plus className="h-4 w-4" />
                                Select Blueprint
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[400px] sm:w-[450px]">
                            <SheetHeader className="mb-6">
                                <SheetTitle className="text-xl font-bold">Available Blueprints</SheetTitle>
                                <SheetDescription>
                                    Select a blueprint to start or drag it to the workspace.
                                </SheetDescription>
                            </SheetHeader>
                            
                            <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-10rem)] px-1">
                                {blueprints.length === 0 ? (
                                    <div className="text-center py-10 px-4 border rounded-lg bg-muted/20">
                                        <p className="text-sm text-muted-foreground mb-4">No blueprints available.</p>
                                        <Button variant="outline" size="sm" onClick={() => router.push('/blueprints/new')}>
                                            Create Blueprint
                                        </Button>
                                    </div>
                                ) : (
                                    blueprints.map(bp => (
                                        <DraggableBlueprint 
                                            key={bp.id} 
                                            blueprint={bp} 
                                            onSelect={() => {
                                                setSelectedBlueprint(bp);
                                                setIsSheetOpen(false);
                                            }} 
                                        />
                                    ))
                                )}
                            </div>
                        </SheetContent>
                    </Sheet>
                )}

                {selectedBlueprint && (
                     <Button variant="outline" size="sm" onClick={() => setSelectedBlueprint(null)}>
                        Change Blueprint
                     </Button>
                )}
            </div>

            <DroppableArea onDrop={!!selectedBlueprint}>
                {selectedBlueprint && (
                    <div className="w-full max-w-3xl mx-auto py-8 px-4 animate-in fade-in zoom-in-95 duration-300">
                        <div className="mb-8 flex items-center justify-center flex-col text-center">
                            <h2 className="text-3xl font-bold mb-2">{selectedBlueprint.name}</h2>
                            <p className="text-sm text-muted-foreground">Fill in the details below to generate the contract.</p>
                        </div>
                        
                        <div className="bg-card border rounded-xl p-8 shadow-sm">
                            <ContractForm
                                fields={selectedBlueprint.fields}
                                onSubmit={handleContractSubmit}
                            />
                        </div>
                    </div>
                )}
            </DroppableArea>
        </div>
    </DndContext>
  );
}
