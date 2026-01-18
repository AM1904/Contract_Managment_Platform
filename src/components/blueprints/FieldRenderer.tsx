import { Field } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Trash2, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface FieldRendererProps {
  field: Field;
  onUpdate: (id: string, updates: Partial<Field>) => void;
  onDelete: (id: string) => void;
  isSelected?: boolean;
}

export function FieldRenderer({ field, onUpdate, onDelete, isSelected }: FieldRendererProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: field.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="relative">
        <Card
        className={cn(
            "p-6 relative group transition-all duration-200 border border-input shadow-sm bg-card hover:border-primary/50",
            isSelected && "border-primary ring-1 ring-primary"
        )}
        >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(field.id);
                    }}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>

        <div className="space-y-4">
            <div className="flex items-center gap-3">
                {/* Drag Handle */}
                <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-1 -ml-1 rounded hover:bg-muted touch-none">
                    <GripVertical className="h-5 w-5 text-muted-foreground" />
                </div>
                
                <Input
                    value={field.label}
                    onChange={(e) => onUpdate(field.id, { label: e.target.value })}
                    className="font-semibold text-base h-10 bg-transparent border-transparent hover:border-input focus:bg-background px-2 -ml-2 w-full max-w-sm transition-colors"
                    placeholder="Field Label"
                />
            </div>

            <div className="pl-8 pr-8">
                {field.type === "text" && (
                    <div className="relative">
                        <Input 
                            disabled 
                            placeholder={field.placeholder || "User will see this text input..."} 
                            className="bg-muted/30 disabled:opacity-70 disabled:cursor-not-allowed" 
                        />
                    </div>
                )}
                {field.type === "date" && (
                    <div className="h-10 w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm text-muted-foreground flex items-center">
                        Select a date...
                    </div>
                )}
                {field.type === "checkbox" && (
                    <div className="flex items-center space-x-3 p-2 rounded-md border border-transparent bg-muted/30 w-full">
                        <div className="h-5 w-5 rounded border border-primary/50 flex-shrink-0" />
                        <Input
                            value={field.placeholder || ""}
                            onChange={(e) => onUpdate(field.id, { placeholder: e.target.value })}
                            className="h-8 bg-transparent border-transparent hover:border-input focus:bg-background px-2 text-sm w-full placeholder:text-muted-foreground/70"
                            placeholder="Checkbox text (e.g. I agree to terms)"
                        />
                    </div>
                )}
                {field.type === "signature" && (
                    <div className="h-24 w-full rounded-lg border-2 border-dashed border-input bg-muted/10 flex items-center justify-center text-muted-foreground text-sm font-medium">
                        Signature Area Preview
                    </div>
                )}
            </div>
            
            <div className="pl-8 flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    <input 
                        type="checkbox" 
                        checked={field.required} 
                        onChange={(e) => onUpdate(field.id, { required: e.target.checked })}
                        className="rounded border-input text-primary focus:ring-primary h-4 w-4"
                    />
                    Required Field
                </label>
            </div>
        </div>
        </Card>
    </div>
  );
}
