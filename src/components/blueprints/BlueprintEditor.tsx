"use client";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Blueprint, Field, FieldType } from "@/lib/types";
import { FieldPalette } from "./FieldPalette";
import { FieldRenderer } from "./FieldRenderer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useBlueprints } from "@/hooks/useBlueprints";
import { 
    DndContext, 
    DragEndEvent, 
    DragOverlay, 
    useSensor, 
    useSensors, 
    PointerSensor,
    closestCenter
} from "@dnd-kit/core";
import { 
    arrayMove, 
    SortableContext, 
    verticalListSortingStrategy 
} from "@dnd-kit/sortable";

interface BlueprintEditorProps {
  initialBlueprint?: Blueprint;
}

export function BlueprintEditor({ initialBlueprint }: BlueprintEditorProps) {
  const router = useRouter();
  const { createBlueprint, updateBlueprint } = useBlueprints();
  
  const [name, setName] = useState(initialBlueprint?.name || ""); 
  const [fields, setFields] = useState<Field[]>(initialBlueprint?.fields || []);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleAddField = (type: FieldType) => {
    const newField: Field = {
      id: uuidv4(),
      type,
      label: `New ${type} field`,
      position: { x: 0, y: fields.length },
      required: false,
    };
    setFields([...fields, newField]);
  };

  const handleUpdateField = (id: string, updates: Partial<Field>) => {
    setFields(fields.map((f) => (f.id === id ? { ...f, ...updates } : f)));
  };

  const handleDeleteField = (id: string) => {
    setFields(fields.filter((f) => f.id !== id));
  };

  const handleSave = () => {
    if (!name.trim()) return;

    if (initialBlueprint) {
      updateBlueprint(initialBlueprint.id, { name, fields });
    } else {
      createBlueprint({ name, fields, description: "" });
    }
    router.push("/blueprints");
  };

  const handleDragStart = (event: any) => {
      setActiveId(event.active.id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    if (active.id !== over.id) {
      setFields((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <DndContext 
        sensors={sensors} 
        collisionDetection={closestCenter} 
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
    >
        <div className="flex flex-col lg:flex-row h-full gap-8">
        <div className="flex-1 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-2xl font-bold h-12 px-4 py-2 w-full max-w-md"
                placeholder="Blueprint Name (e.g., NDA Template)"
            />
            <Button onClick={handleSave} className="gap-2 w-full sm:w-auto" disabled={!name.trim()}>
                <Save className="h-4 w-4" />
                Save Blueprint
            </Button>
            </div>

            <div className="flex-1 bg-muted/20 rounded-xl border-2 border-dashed border-muted p-6 min-h-[500px]">
                {fields.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-4">
                        <p className="text-lg font-medium">No fields added yet</p>
                        <p className="text-sm">Click a field type from the palette to start building.</p>
                    </div>
                ) : (
                    <SortableContext 
                        items={fields.map(f => f.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <div className="max-w-2xl mx-auto space-y-4">
                            {fields.map((field) => (
                                <FieldRenderer
                                    key={field.id}
                                    field={field}
                                    onUpdate={handleUpdateField}
                                    onDelete={handleDeleteField}
                                />
                            ))}
                        </div>
                    </SortableContext>
                )}
            </div>
        </div>
        
        <div className="w-full lg:w-72 flex-shrink-0">
            <FieldPalette onAddField={handleAddField} />
        </div>
        </div>
        <DragOverlay>
            {activeId ? (
                <div className="p-4 bg-background border rounded shadow-lg opacity-80 w-[600px]">
                    {/* Simplified drag preview */}
                    <div className="h-12 bg-muted/50 rounded flex items-center px-4 font-semibold">
                       Moving Field...
                    </div>
                </div>
            ) : null}
        </DragOverlay>
    </DndContext>
  );
}
